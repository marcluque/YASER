#ifndef WATCHED_LITERALS_H
#define WATCHED_LITERALS_H
#include <formula.h>

namespace WatchedLiterals {

/**
 * @warning Invariant: watched literals are at positions 0 and 1 in clause
 * \param formula
 * \param clause_index
 */
void add_clause_to_watch(Formula& formula, ClauseIndex clause_index);

/**
 * @warning Assumes that `literal_to_imply` is at position 0
 * @param formula
 * @param clause_index
 * @param literal_to_imply
 */
void add_learnt_conflict_clause_to_watch(Formula& formula, ClauseIndex clause_index, Literal literal_to_imply);

/**
 * \brief
 * \param formula
 * \param negated_watched_literal
 */
void update(Formula& formula, Literal negated_watched_literal);
} // namespace WatchedLiterals

#endif // WATCHED_LITERALS_H
