#include <vector>
#include <algorithm>
#include <ranges>
#include <functional>
#include "literal.h"
#include "conflict_resolution.h"
#include "verify.h"
#include "formula.h"
#include "vsids.h"

namespace ConflictResolution {

namespace {

bool is_redundant(Formula& formula, const Literal start_literal) {
    // Drop a literal if the other literals of its reason are already in the clause,
    // because they force it to be false anyway
    const auto marker = formula.number_of_conflicts();
    auto& worklist = formula.minimization_worklist();
    worklist.clear();
    worklist.push_back(start_literal);

    for (auto i = 0uz; i < worklist.size(); ++i) {
        const auto current = worklist[i];

        const auto trail_index = formula.assignment_trail_index()[current.index()];
        const auto antecedent = formula.trail_assignment(trail_index).antecedent;

        if (!antecedent) {
            std::ranges::for_each(worklist | std::views::drop(1), [&](const auto l) {
                formula.variable_seen_in_conflict_analysis()[l.index()] = 0;
            });
            return false;
        }

        for (const auto l : formula.clause(*antecedent).literals | std::views::drop(1)) {
            if (formula.literal_decision_level(l) != 0
                && formula.literal_seen_in_conflict_analysis(l) != marker) {
                formula.variable_seen_in_conflict_analysis()[l.index()] = marker;
                worklist.push_back(l);
            }
        }
    }

    return true;
}

void minimize_learnt_clause(Formula& formula, const std::size_t asserting_literal_index) {
    const auto learnt_clause_literals = formula.literals() | std::views::drop(asserting_literal_index + 1);
    const auto removed = std::ranges::remove_if(learnt_clause_literals, std::bind_front(is_redundant, std::ref(formula)));
    formula.literals().erase(removed.begin(), removed.end());
    formula.number_of_minimized_literals() += removed.size();
}

} // namespace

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

    minimize_learnt_clause(formula, asserting_literal_index);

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
