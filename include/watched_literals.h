#ifndef WATCHED_LITERALS_H
#define WATCHED_LITERALS_H
#include <formula.h>

namespace WatchedLiterals {

bool watched_clauses_contains_duplicates(const Formula& formula);

/**
 * @warning Invariant: watched literals are at positions 0 and 1 in clause
 * \param formula
 * \param clause_index
 */
void add_clause_to_watch(Formula& formula, ClauseIndex clause_index);

/**
 * \brief
 * \param formula
 * \param negated_watched_literal
 */
void update(Formula& formula, Literal negated_watched_literal);
} // namespace WatchedLiterals

#endif // WATCHED_LITERALS_H
