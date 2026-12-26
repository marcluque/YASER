#include <algorithm>
#include <ranges>
#include "watched_literals.h"
#include "formula.h"
#include "log.h"
#include "verify.h"

#include <iostream>

#if YASER_DEBUG
#include "clause.h"
#include "dimacs_parser.h"
#endif

namespace WatchedLiterals {

bool watched_clauses_contains_duplicates(const Formula& formula) {
    const auto& watched_lists = formula.watched_literal_clause_map();

    for (std::size_t i = 0; i < watched_lists.size(); ++i) {
        const auto& clauses = watched_lists[i];
        if (clauses.size() < 2) {
            continue;
        }

        auto sorted_clauses = clauses | std::views::transform(&Watch::clause) | std::ranges::to<std::vector>();
        std::ranges::sort(sorted_clauses);

        if (const auto it = std::ranges::adjacent_find(sorted_clauses);
            it != sorted_clauses.end()) {
            ERROR_LOG(
                "Duplicate ClauseIndex {} found for literal {}, clauses: {}",
                *it,
                Formula::literal_from_watch_list_index(i),
                sorted_clauses);
            return true;
            }
    }

    return false;
}

void add_clause_to_watch(Formula& formula, const ClauseIndex clause_index) {
    const auto [literals] = formula.clause(clause_index);
    VERIFY_NE(literals.size(), 0);

    // We don't watch unary clauses, bcp does them first at level 0, they never change their value
    if (literals.size() == 1) {
        return;
    }

    formula.watched_clauses(literals[0]).push_back({clause_index, literals[1]});
    formula.watched_clauses(literals[1]).push_back({clause_index, literals[0]});
}

void update(Formula& formula, const Literal negated_watched_literal) {
    auto& affected_clause_indices = formula.watched_clauses(negated_watched_literal);
    if (affected_clause_indices.empty()) {
        return;
    }

    // Iterate by index so we can modify while iterating
    for (std::size_t i = 0; i < affected_clause_indices.size();) {
        const auto [affected_clause_index, blocker] = affected_clause_indices[i];
        VERIFY_NE(blocker, negated_watched_literal);
        VERIFY(std::ranges::contains(formula.clause(affected_clause_index), blocker));
        VERIFY(!formula.is_clause_deleted(affected_clause_index));

        if (blocker.satisfied_by(formula.assignment(blocker))) {
            ++i;
            continue;
        }

        const auto literals = formula.literals(formula.literal_range(affected_clause_index));

        VERIFY_GE(literals.size(), 2);
        VERIFY(literals[0] == negated_watched_literal || literals[1] == negated_watched_literal);

        if (literals[0] == negated_watched_literal) {
            std::swap(literals[0], literals[1]);
        }
        const auto partner_literal = literals[0];

        const auto partner_assignment = formula.assignment(partner_literal);
        if (partner_literal.satisfied_by(partner_assignment)) {
            affected_clause_indices[i].blocker = partner_literal;
            ++i;
            continue;
        }

        // Pos 0 and 1 are assumed to be watched literals, we don't have to check them again
        const auto replacement_candidates = literals | std::ranges::views::drop(2);
        const auto is_false = [&](const auto& l) { return formula.is_false(l); };
        if (auto replacement_it = std::ranges::find_if_not(replacement_candidates, is_false);
            replacement_it != replacement_candidates.end()) {
            // Try to find a new literal (replacement) to watch

            affected_clause_indices[i] = affected_clause_indices.back();
            affected_clause_indices.pop_back();

            formula.watched_clauses(*replacement_it).push_back({affected_clause_index, partner_literal});
            std::swap(literals[1], *replacement_it);

            VERIFY(!watched_clauses_contains_duplicates(formula));

            continue;
        }

        if (partner_assignment == Value::UNASSIGNED) {
            // Clause is unit, partner_literal is unassigned
            formula.enqueue(partner_literal, affected_clause_index);
        } else {
            // Clause is conflicting -> resolve
            [[maybe_unused]] auto clause = formula.clause(affected_clause_index);
            DEBUG_LOG("Clause {} ({}) is conflicting @ DL {} (conflict #{})", affected_clause_index, clause,
                      formula.decision_level(), formula.number_of_conflicts() + 1);

            std::swap(literals[0], literals[1]);
            formula.conflicting_clause() = affected_clause_index;

            // We can stop here, even if the literal appears in other clauses since the conflict resolution will
            // make the propagation invalid anyway
            return;
        }

        ++i;
    }
}
} // namespace WatchedLiterals