#include <vector>
#include <algorithm>
#include <ranges>
#include "literal.h"
#include "conflict_resolution.h"
#include "verify.h"
#include "formula.h"
#include "vsids.h"

namespace ConflictResolution {

DecisionLevel analyze_conflict(Formula& formula) {
    VERIFY(formula.conflicting_clause());

    if (formula.decision_level() == 0) {
        return -1;
    }

    const auto asserting_literal_index = formula.literals().size();
    // Reserve space for the asserting literal
    formula.literals().push_back(INVALID_LITERAL);

    auto current_clause_index = *formula.conflicting_clause();
    auto assignment_trail_index = formula.assignment_trail().size() - 1;
    auto remaining_variables_on_decision_level = 1;

    auto last_implied_literal = formula.clause(current_clause_index).literals[0];
    formula.variable_seen_in_conflict_analysis()[last_implied_literal.index()] = formula.number_of_conflicts();
    VSIDS::update_variable_priority(formula, last_implied_literal.variable());

    do {
        VERIFY_NE(current_clause_index, INVALID_CLAUSE);
        // Reward learned clauses involved in conflict resolution
        if (current_clause_index >= ClauseIndex{formula.number_of_input_clauses()}) {
            VSIDS::update_clause_priority(formula, current_clause_index);
        }

        // Every clause has the last assigned literal at the 0th position
        for (const auto [start, end] = formula.literal_range(current_clause_index);
             const auto i : std::views::iota(start + 1, end)) {
            const auto literal = formula.literal(i);
            if (const auto index = literal.index();
                formula.variable_seen_in_conflict_analysis()[index] != formula.number_of_conflicts()
                && formula.variable_decision_level()[index] > 0) {
                // TODO: Make the priority update lazy (update all, then heapify)
                VSIDS::update_variable_priority(formula, literal.variable());
                formula.variable_seen_in_conflict_analysis()[index] = formula.number_of_conflicts();
                //VERIFY(formula.variable_decision_level()[variable], std::less_equal{}, formula.decision_level());
                if (formula.variable_decision_level()[index] >= formula.decision_level()) {
                    ++remaining_variables_on_decision_level;
                } else {
                    // Write to learned clause
                    formula.literals().push_back(literal);
                }
            }
        }

        // Find next clause to resolve
        while (formula.variable_seen_in_conflict_analysis()[formula.trail_assignment(assignment_trail_index).variable.index] != formula.number_of_conflicts()) {
            --assignment_trail_index;
        }

        last_implied_literal = formula.trail_assignment(assignment_trail_index).literal();

        //formula.variable_seen_in_conflict_analysis()[formula.assignment_trail()[assignment_trail_index].variable] = false;

        current_clause_index = formula.trail_assignment(assignment_trail_index).antecedent.value_or(INVALID_CLAUSE);
        // Subtract one for the last assigned literal that we are skipping
        --remaining_variables_on_decision_level;
        --assignment_trail_index;
    } while (remaining_variables_on_decision_level != 0);

    formula.literal(asserting_literal_index) = ~last_implied_literal;

    DecisionLevel backtrack_level = 0;
    const auto learned_literal_range = LiteralRange{.start = asserting_literal_index, .end = formula.literals().size()};
    if (learned_literal_range.size() > 1) {
        const auto level = [&](const auto literal) { return formula.variable_decision_level()[literal.index()]; };
        const auto rest = formula.literals(learned_literal_range) | std::views::drop(1);
        std::iter_swap(rest.begin(), std::ranges::max_element(rest, {}, level));
        backtrack_level = level(rest.front());
    }

    formula.learn_clause(learned_literal_range);

    return backtrack_level;
}

} // namespace ConflictResolution
