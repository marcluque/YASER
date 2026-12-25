#include <unordered_set>
#include <algorithm>
#include <ranges>
#include <tuple>

#include "formula.h"
#include "clause.h"
#include "log.h"
#include "verify.h"
#include "watched_literals.h"

Formula::Formula(const std::size_t num_variables, const std::size_t num_clauses)
#ifdef YASER_CERTIFICATE
 : Formula(num_variables, num_clauses, std::filesystem::temp_directory_path() / "yaser.tmp") {
#else
 : Formula(num_variables, num_clauses, std::filesystem::path{}) {
#endif
}

Formula::Formula(const std::size_t num_variables, const std::size_t num_clauses, const std::filesystem::path& certificate_path)
    : m_number_of_variables(num_variables), m_number_of_input_clauses(num_clauses), m_conflicting_clause(std::nullopt),
      m_decision_level(0), m_literal_ranges(num_clauses), m_assignment_map(num_variables + 1),
      m_assignment_trail_index(num_variables + 1), m_variable_decision_level(num_variables + 1),
      m_unit_clause_map(num_clauses), m_clause_watched_literals_map(num_clauses), m_watched_literal_clause_map(2 * (num_variables + 1)), m_clause_priority(num_clauses),
      m_learnt_clause_limit(2'000), m_next_variable(num_variables + 1),
      m_locked_clause_map(num_clauses), m_literal_block_distance(num_clauses),
      m_decision_level_seen_in_clause(num_variables + 1), m_variable_decay_factor(0.95), m_variable_increment_factor(1), m_polarity(num_variables + 1), m_variable_seen_in_conflict_analysis(num_variables + 1) {
    if (!certificate_path.empty()) {
        m_certificate_output_stream.open(certificate_path, std::ios::out | std::ios::trunc);
    }
    DEBUG_LOG("Using certificate path {}", certificate_path.string());
    DEBUG_LOG("Number of allowed learned clauses: {}", m_learnt_clause_limit);
}

void Formula::learn_clause(LiteralRange literal_range) {
    VERIFY_EQ(m_unit_clauses.size(), 0);

#ifdef YASER_CERTIFICATE
    const auto clause_dimacs_format = literal_range.clause(m_literals).dimacs();
    m_certificate_output_stream << clause_dimacs_format << '\n';
#endif

    m_literal_ranges.emplace_back(literal_range);
    m_clause_watched_literals_map.emplace_back(INVALID_LITERAL_PAIR);

    auto clause_index = ClauseIndex{m_literal_ranges.size() - 1};

    // We know clauses learnt after conflicts will be unit after backtracking by definition
    // Hence, we can simply add them already
    const auto literal_to_imply = m_literals[literal_range.start];
    m_unit_clauses.emplace_back(clause_index, literal_to_imply);
    m_unit_clause_map.push_back(true);

    // Starting watching clause
    WatchedLiterals::add_learnt_conflict_clause_to_watch(*this, clause_index, literal_to_imply);

    // Start with priority 1
    m_clause_priority.push_back(1);

    // We keep it as false for now: this clause is asserting so it will be used as reason for a propagation
    // and automatically be locked
    m_locked_clause_map.push_back(false);

     // Compute LBD
     std::uint32_t lbd = 0;
     const auto marker = m_number_of_conflicts;
     for (const auto literal : literal_range.clause(m_literals)) {
         if (const auto dl = m_variable_decision_level[literal.index()];
             m_decision_level_seen_in_clause[dl] != marker) {
             ++lbd;
             m_decision_level_seen_in_clause[dl] = marker;
         }
     }
     m_literal_block_distance.push_back(lbd);

    VERIFY_EQ(m_unit_clause_map.size(), m_literal_ranges.size());
    VERIFY_EQ(m_clause_priority.size(), m_literal_ranges.size());
    VERIFY_EQ(m_clause_watched_literals_map.size(), m_literal_ranges.size());
    VERIFY_EQ(m_locked_clause_map.size(), m_literal_ranges.size());
    DEBUG_LOG("Learnt clause c_{}: ({}) @ DL {}", clause_index.index, literal_range.clause(m_literals), m_decision_level);
}

void Formula::delete_learnt_clauses() {
    std::vector<ClauseIndex> deletion_candidates;
    for (const auto clause_index : std::views::iota(m_number_of_input_clauses, number_of_clauses())) {
        if (!is_clause_locked({clause_index})
            && m_clause_watched_literals_map[clause_index] != INVALID_LITERAL_PAIR
            && m_literal_block_distance[clause_index] > 2) {
            deletion_candidates.push_back({clause_index});
        }
    }

    const auto is_worse_clause_score = [&](const auto& a, const auto& b) {
        return std::make_tuple(m_literal_block_distance[a.index], -clause_priority(a), b.index)
               > std::make_tuple(m_literal_block_distance[b.index], -clause_priority(b), a.index);
    };

    const auto number_to_delete = static_cast<std::ptrdiff_t>(deletion_candidates.size()) / 2;
    const auto kept_clause_it = deletion_candidates.begin() + number_to_delete;
    std::ranges::nth_element(deletion_candidates, kept_clause_it, is_worse_clause_score);

    for (const auto [index] : deletion_candidates | std::ranges::views::take(number_to_delete)) {
        m_clause_watched_literals_map[index] = INVALID_LITERAL_PAIR;
#ifdef YASER_CERTIFICATE
        const auto clause_dimacs_format = m_literal_ranges[index].clause(m_literals).dimacs();
        m_certificate_output_stream << "d " << clause_dimacs_format << '\n';
#endif
    }

    for (auto& watched_literal_clause_map : m_watched_literal_clause_map) {
        std::erase_if(watched_literal_clause_map, [&](const auto clause_index) {
            return m_clause_watched_literals_map[clause_index.index] == INVALID_LITERAL_PAIR;
        });
    }

     m_number_of_deleted_clauses += number_to_delete;

     m_learnt_clause_limit = number_of_learnt_clauses() + 1'000;
}

bool Formula::is_assignment_trail_valid() {
    std::unordered_set<Variable> variables{};

    // Check if any variable appears more than once in the assignment trail
    const auto duplicate_exists = std::ranges::any_of(m_assignment_trail, [&](const auto& assignment) {
        if (variables.contains(assignment.variable)) {
            DEBUG_LOG("Duplicate variable in assignment trail: {}", assignment.variable.index);
            return true;
        }
        variables.insert(assignment.variable);
        return false;
    });

    if (duplicate_exists) {
        ERROR_LOG("Found duplicate variable in assignment trail");
        return false;
    }

    if (m_assignment_trail.size() > m_number_of_variables) {
        ERROR_LOG("Assignment trail size ({}) does not match number of variables ({})", m_assignment_trail.size(), m_number_of_variables);
        return false;
    }

    auto anyVariableInClauseSatisfied = [&](const Clause& clause) {
        return std::ranges::any_of(clause, [&](const auto l) {
            const auto value = m_assignment_map[l.index()];
            const auto positive = l.positive();
            return (value == Value::TRUE && positive) || (value == Value::FALSE && !positive);
        });
    };

    auto clauses = m_literal_ranges | std::ranges::views::transform([&](const auto& r) {
        return r.clause(m_literals);
    });

    // Check that every clause is satisfied
    if (const bool all_clauses_satisfied = std::ranges::all_of(clauses, anyVariableInClauseSatisfied);
        !all_clauses_satisfied) {
        ERROR_LOG("One or more clauses are not satisfied by assignment trail");
        return false;
    }

    DEBUG_LOG("Assignment trail is valid");
    return true;
}
