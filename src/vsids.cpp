#include "vsids.h"
#include "formula.h"
#include "verify.h"

#include <algorithm>

namespace VSIDS {

void update_variable_priorities(Formula& formula, const Clause literals_to_update) {
    for (const auto& literal : literals_to_update.literals) {
        update_variable_priority(formula, literal.variable());
    }
}

void update_variable_priority(Formula& formula, const Variable variable) {
    // Rescale
    if (formula.next_variable().bump(variable, formula.variable_increment_factor()) > 1e100) {
        formula.next_variable().scale(1e-100);
        formula.variable_increment_factor() *= 1e-100;
    }
}

void update_clause_priority(Formula& formula, const ClauseIndex clause_index) {
    // TODO: Periodically divide by factor
    ++formula.clause_priority(clause_index);
}

} // namespace VSIDS
