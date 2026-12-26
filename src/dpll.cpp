#include <algorithm>
#include <ranges>
#include <random>

#include "conflict_resolution.h"
#include "watched_literals.h"
#include "formula.h"
#include "restart_policy.h"
#include "dpll.h"
#include "clause.h"
#include "verify.h"

namespace DPLL {

namespace impl {

bool bcp(Formula& formula) {
    for (const auto& [clause_index, literal] : formula.unit_clauses()) {
        VERIFY_EQ(formula.clause(clause_index).literals[0], literal);
        if (const auto value = formula.assignment(literal); value == Value::UNASSIGNED) {
            formula.enqueue(literal, clause_index);
        } else if (!literal.satisfied_by(value)) {
            formula.conflicting_clause() = clause_index;
            break;
        }
    }

    formula.unit_clauses().clear();

    const auto& trail = formula.assignment_trail();
    auto& propagated_count = formula.propagated_count();
    while (!formula.conflicting_clause() && propagated_count < trail.size()) {
        WatchedLiterals::update(formula, ~trail[propagated_count].literal());
        ++propagated_count;
    }

    return !formula.conflicting_clause();
}

bool decide(Formula& formula) {
    if (formula.assignment_trail().size() == formula.number_of_variables()) {
        return false;
    }

    auto variable = INVALID_VARIABLE;
    while (!formula.next_variable().empty()) {
        if (const auto candidate = formula.next_variable().removeMax();
            formula.assignment(candidate) == Value::UNASSIGNED) {
            variable = candidate;
            break;
        }
    }

    if (variable == INVALID_VARIABLE) {
        return false;
    }

    formula.decision_level() += 1;
    formula.number_of_decisions() += 1;

    const auto literal = Literal{variable, formula.polarity()[variable.index]};

    DEBUG_LOG("Deciding {} @ DL {}", literal, formula.decision_level());

    formula.enqueue(literal, std::nullopt);

    return true;
}

void backtrack(Formula& formula, const DecisionLevel backtrack_level) {
    DEBUG_LOG("Backtracking to level {}", backtrack_level);

    while (!formula.assignment_trail().empty() && formula.assignment_trail().back().decision_level > backtrack_level) {
        const auto assignment = formula.assignment_trail().back();
        formula.assignment_trail().pop_back();
        if (assignment.antecedent) {
            VERIFY_GT(formula.locked_clause(*assignment.antecedent), 0);
            formula.locked_clause(*assignment.antecedent) -= 1;
        }
        formula.polarity()[assignment.variable.index] = formula.assignment(assignment.variable) == Value::FALSE;
        formula.unassign(assignment.variable);
        if (!formula.next_variable().contains(assignment.variable)) {
            formula.next_variable().push(assignment.variable);
        }
        formula.variable_decision_level()[assignment.variable.index] = 0;

        // NOTE: We do not have to adjust the watched literals when backtracking!

        // NOTE 2: We do not have to adjust the unit clauses.
        //         The only unit clause here should be the conflict clause we are learning.
    }

    formula.propagated_count() = formula.assignment_trail().size();
}

constexpr bool unsatisfiable([[maybe_unused]] Formula& formula) {
#ifdef YASER_CERTIFICATE
    formula.certificate_output_stream() << "0" << std::endl;
#endif
    return false;
}

} // namespace impl

bool run(Formula& formula) {
    RestartPolicy restart_policy{};

    if (!impl::bcp(formula)) {
        return impl::unsatisfiable(formula);
    }

    while (true) {
        std::ignore = impl::bcp(formula);
        if (formula.conflicting_clause()) {
            formula.number_of_conflicts() += 1;

            // We have found a conflict, we can erase the currently stored unit clauses
            formula.unit_clauses().clear();

            const auto backtrack_level = ConflictResolution::analyze_conflict(formula);
            if (backtrack_level < 0) {
                return impl::unsatisfiable(formula);
            }

            // Conflict analysis was successful, reset the conflict
            formula.conflicting_clause() = std::nullopt;

            restart_policy.on_conflict(formula.literal_block_distance().back(), formula.number_of_conflicts());

            impl::backtrack(formula, backtrack_level);

            // Backtracking was successful, reset decision level
            formula.decision_level() = backtrack_level;

            formula.variable_increment_factor() *= 1 / formula.variable_decay_factor();
        } else {
            if (restart_policy.should_restart()) {
                restart_policy.on_restart();
                impl::backtrack(formula, 0);
                formula.decision_level() = 0;
                formula.number_of_restarts() += 1;
            }

            // TODO: change the periodicity
            if (formula.number_of_learnt_clauses() > formula.learnt_clause_limit()) {
                DEBUG_LOG("Current number of learnt clauses {} exceeds learnt clauses limit {}", formula.number_of_learnt_clauses(), formula.learnt_clause_limit());
                formula.delete_learnt_clauses();
            }

            if (!impl::decide(formula)) {
                // No more variables to assign and no conflict -> SAT
                return true;
            }
        }
    }
}
} // namespace DPLL