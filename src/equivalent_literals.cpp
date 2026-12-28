#include "equivalent_literals.h"

#include "formula.h"

#include <algorithm>
#include <limits>
#include <numeric>
#include <ranges>

#include "verify.h"

EquivalentLiterals::EquivalentLiterals(const std::size_t number_of_variables) : m_start(2 * number_of_variables + 3), m_representative(m_start.size()) {
}

void EquivalentLiterals::add_binary_clause(Literal first, Literal second) {
    m_binary_clauses.emplace_back(first, second);
    m_start[(~first).literal] += 1;
    m_start[(~second).literal] += 1;
}

bool EquivalentLiterals::replace(Formula& formula) {
    build_graph();

    if (!find_groups()) {
        return false;
    }

    replace_literals(formula);

    return true;
}

void EquivalentLiterals::build_graph() {
    std::partial_sum(m_start.begin(), m_start.end(), m_start.begin());

    m_targets.resize(2 * m_binary_clauses.size());

    const auto add_edge = [&](const Literal from, const Literal to) {
        m_start[from.literal] -= 1;
        m_targets[m_start[from.literal]] = to;
    };

    for (const auto [first, second] : m_binary_clauses) {
        add_edge(~first, second);
        add_edge(~second, first);
    }

    VERIFY_EQ(m_start.back(), m_targets.size());
}

bool EquivalentLiterals::find_groups() {
    struct Step {
        Literal literal{};
        std::uint32_t id{};
        std::span<const Literal> remaining{};
    };

    std::vector<Step> path_stack;
    std::vector<Literal> group;
    std::vector<std::uint32_t> lowest(m_start.size());

    std::uint32_t node_id{};
    const auto visit = [&](const Literal literal) {
        ++node_id;
        lowest[literal.literal] = node_id;
        group.push_back(literal);
        path_stack.push_back({literal, node_id, targets_of(literal)});
    };

    for (const auto variable_index : std::ranges::views::iota(1U, m_start.size() / 2)) {
        for (const auto start_literal : {Literal{Variable{variable_index}, false}, Literal{Variable{variable_index}, true}}) {
            if (lowest[start_literal.literal] != 0) {
                continue; // Already visited
            }

            visit(start_literal);
            while (!path_stack.empty()) {
                auto& remaining = path_stack.back().remaining;
                const auto literal = path_stack.back().literal;
                const auto id = path_stack.back().id;
                if (!remaining.empty()) {
                    const auto target = remaining.front();
                    remaining = remaining.subspan(1);
                    if (lowest[target.literal] == 0) {
                        visit(target);
                    } else {
                        lowest[literal.literal] = std::min(lowest[target.literal], lowest[literal.literal]);
                    }
                } else { // curr is completely visited
                    path_stack.pop_back();
                    if (lowest[literal.literal] == id) {
                        const auto group_members = std::ranges::find_last(group, literal);
                        const auto representative = std::ranges::min(group_members, {}, &Literal::literal);
                        for (const auto m : group_members) {
                            m_representative[m.literal] = representative;
                            lowest[m.literal] = std::numeric_limits<std::uint32_t>::max();
                        }
                        // Abort early if we find that x and ¬x are present in the same group (UNSAT)
                        if (m_representative[(~representative).literal] == representative) {
                            return false;
                        }
                        group.erase(group_members.begin(), group_members.end());
                    }

                    if (!path_stack.empty()) {
                        const auto parent = path_stack.back();
                        lowest[parent.literal.literal] = std::min(lowest[parent.literal.literal], lowest[literal.literal]);
                    }
                }
            }
        }
    }

    return true;
}

void EquivalentLiterals::replace_literals(Formula& formula) const {
    std::vector<std::uint32_t> last_seen_clause(m_representative.size());
    for (const auto clause_index : std::views::iota(0U, formula.number_of_input_clauses())) {
        auto& range = formula.literal_range(clause_index);
        const auto literals = formula.literals(range);

        const auto marker = clause_index + 1;
        std::size_t kept{};
        for (const auto [literal] : literals) {
            const auto replacement_literal = m_representative[literal];
            if (last_seen_clause[replacement_literal.literal] == marker) {
                continue;
            }

            // x ∨ ¬x is a tautology so the clause is useless
            if (last_seen_clause[(~replacement_literal).literal] == marker) {
                formula.mark_clause_deleted({clause_index});
                break;
            }

            last_seen_clause[replacement_literal.literal] = marker;
            literals[kept] = replacement_literal;
            ++kept;
        }

        range.end = range.start + kept;
    }
}

