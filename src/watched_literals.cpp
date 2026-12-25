#include <algorithm>
#include <ranges>
#include "watched_literals.h"
#include "formula.h"
#include "log.h"
#include "verify.h"

#include <iostream>

#if YASER_DEBUG
#include "clause.h"
#endif

namespace WatchedLiterals {

void add_clause_to_watch(Formula& formula, const ClauseIndex clause_index) {
    VERIFY_NE(literals.size(), 0);
    if (const auto [literals] = formula.clause(clause_index);
        literals.size() == 1) {
        // We set the second literal in the literal pair to an invalid one since we have a unit clause with only
        // one literal. This will be checked for in the watched literals update function, so we do not use the
        // invalid literal
        formula.watched_literals(clause_index) = {literals[0], INVALID_LITERAL};
        formula.watched_clauses(literals[0]).push_back(clause_index);
    } else {
        formula.watched_literals(clause_index) = {literals[0], literals[1]};
        formula.watched_clauses(literals[0]).push_back(clause_index);
        formula.watched_clauses(literals[1]).push_back(clause_index);
    }
}

void add_learnt_conflict_clause_to_watch(Formula& formula, const ClauseIndex clause_index, Literal literal_to_imply) {
    const auto clause = formula.clause(clause_index);
    VERIFY_NE(clause.size(), 0);
    VERIFY_EQ(clause.literals[0], literal_to_imply);

    if (clause.size() == 1) {
        // We set the second literal in the literal pair to an invalid one since we have a unit clause with only
        // one literal. This will be checked for in the watched literals update function, so we do not use the
        // invalid literal
        formula.watched_literals(clause_index) = {clause.literals[0], INVALID_LITERAL};
        formula.watched_clauses(clause.literals[0]).push_back(clause_index);
    } else {
        const auto second_literal_to_watch = clause.literals[1];
        formula.watched_literals(clause_index) = {literal_to_imply, second_literal_to_watch};
        formula.watched_clauses(literal_to_imply).push_back(clause_index);
        formula.watched_clauses(second_literal_to_watch).push_back(clause_index);
    }

    VERIFY(!DimacsParser::impl::watched_clauses_contains_duplicates(formula));
}

void update(Formula& formula, const Literal negated_watched_literal) {
    auto& affected_clause_indices = formula.watched_clauses(negated_watched_literal);
    if (affected_clause_indices.empty()) {
        return;
    }

    // Iterate by index so we can modify while iterating
    for (std::size_t i = 0; i < affected_clause_indices.size();) {
        const auto affected_clause_index = affected_clause_indices[i];
        // Find partner literal of `negated_watched_literal`
        [[maybe_unused]] const auto [first_watched_literal, second_watched_literal] = formula.watched_literals(affected_clause_index);
        VERIFY_NE(first_watched_literal, INVALID_LITERAL);

        // Handle unit clauses which have only one watched literal
        if (second_watched_literal == INVALID_LITERAL) {
            VERIFY_EQ(first_watched_literal, negated_watched_literal);
            formula.conflicting_clause() = affected_clause_index;
            return;
        }

        const auto literals = formula.literals(formula.literal_range(affected_clause_index));

        VERIFY(first_watched_literal == negated_watched_literal || second_watched_literal == negated_watched_literal);
        VERIFY((first_watched_literal == literals[0] && second_watched_literal == literals[1])
            || (first_watched_literal == literals[1] && second_watched_literal == literals[0]));

        if (literals[0] == negated_watched_literal) {
            std::swap(literals[0], literals[1]);
        }
        const auto partner_literal = literals[0];

        // TODO: Maybe this could start with a check whether clause is unit?
        const auto partner_assignment = formula.assignment(partner_literal);
        if (partner_literal.satisfied_by(partner_assignment)) {
            ++i;
            continue;
        }

        // Pos 0 and 1 are assumed to be watched literals, we don't have to check them again
        const auto new_partner_candidates = literals | std::ranges::views::drop(2);
        const auto is_false = [&](const auto& l) { return formula.is_false(l); };
        if (auto new_partner_it = std::ranges::find_if_not(new_partner_candidates, is_false);
            new_partner_it != new_partner_candidates.end()) {
            // Try to find a new literal to watch

            affected_clause_indices[i] = affected_clause_indices.back();
            affected_clause_indices.pop_back();

            formula.watched_literals(affected_clause_index) = {*new_partner_it, partner_literal};
            formula.watched_clauses(*new_partner_it).push_back(affected_clause_index);
            std::swap(literals[1], *new_partner_it);

            VERIFY(!DimacsParser::impl::watched_clauses_contains_duplicates(formula));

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