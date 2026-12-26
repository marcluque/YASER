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
    const auto marker = formula.number_of_conflicts();
    formula.variable_seen_in_conflict_analysis()[last_implied_literal.index()] = marker;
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
            if (const auto literal = formula.literal(i);
                formula.literal_seen_in_conflict_analysis(literal) != marker
                && formula.literal_decision_level(literal) > 0) {
                // TODO: Make the priority update lazy (update all, then heapify)
                VSIDS::update_variable_priority(formula, literal.variable());
                formula.variable_seen_in_conflict_analysis()[literal.index()] = marker;
                //VERIFY(formula.variable_decision_level()[variable], std::less_equal{}, formula.decision_level());
                if (formula.literal_decision_level(literal) >= formula.decision_level()) {
                    ++remaining_variables_on_decision_level;
                } else {
                    // Write to learned clause
                    formula.literals().push_back(literal);
                }
            }
        }

        // Find next clause to resolve
        while (formula.literal_seen_in_conflict_analysis(formula.trail_assignment(assignment_trail_index).literal()) != marker) {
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

    formula.number_of_learnt_literals() += formula.literals().size() - asserting_literal_index;

    // Minimize learnt clause: a learnt clause forbids an assignment, if a reason for any literal l in the learnt clause
    // already forbids the that same assignment (without l), we don't need l in the learnt clause
    const auto learnt_clause_literals = formula.literals() | std::views::drop(asserting_literal_index + 1);
    const auto is_redundant = [&](const Literal l) {
        const auto trail_index = formula.assignment_trail_index()[l.index()];
        const auto antecedent = formula.trail_assignment(trail_index).antecedent;
        if (!antecedent) {
            return false;
        }

        const auto is_covered = [&](const Literal antecedent_literal) {
            return formula.literal_seen_in_conflict_analysis(antecedent_literal) == marker || formula.literal_decision_level(antecedent_literal) == 0;
        };
        return std::ranges::all_of(formula.clause(*antecedent).literals | std::views::drop(1), is_covered);
    };
    const auto removed = std::ranges::remove_if(learnt_clause_literals, is_redundant);
    formula.literals().erase(removed.begin(), removed.end());
    formula.number_of_minimized_literals() += removed.size();

    DecisionLevel backtrack_level = 0;
    const auto learned_literal_range = LiteralRange{.start = asserting_literal_index, .end = formula.literals().size()};
    if (learned_literal_range.size() > 1) {
        const auto level = [&](const auto literal) { return formula.literal_decision_level(literal); };
        const auto rest = formula.literals(learned_literal_range) | std::views::drop(1);
        std::iter_swap(rest.begin(), std::ranges::max_element(rest, {}, level));
        backtrack_level = level(rest.front());
    }

    formula.learn_clause(learned_literal_range);

    return backtrack_level;
}

} // namespace ConflictResolution
