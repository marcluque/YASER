#pragma once

#include <cstdint>
#include <vector>
#include <span>
#include <utility>
#include "literal.h"

class Formula;

class EquivalentLiterals {
public:
    explicit EquivalentLiterals(std::size_t number_of_variables);

    void add_binary_clause(Literal first, Literal second);
    [[nodiscard]] bool replace(Formula& formula);

    [[nodiscard]] bool is_replaced(const Variable variable) const {
        const auto literal = Literal{variable, false};
        return m_representative[literal.literal] != literal;
    }

private:
    void build_graph();
    /**
     * Use Tarjan's algorithm to find strongly connected components among the literals.
     *
     * @return true iff no group had x and ¬x present.
     * The actual results of the algorithm are stored in `m_representative`
     */
    [[nodiscard]] bool find_groups();
    void replace_literals(Formula& formula) const;

    [[nodiscard]] constexpr std::span<const Literal> targets_of(const Literal literal) const {
        const auto begin = m_start[literal.literal];
        return std::span{m_targets}.subspan(begin, m_start[literal.literal + 1] - begin);
    }

    std::vector<std::pair<Literal, Literal>> m_binary_clauses{};
    std::vector<Literal> m_targets{};
    std::vector<std::uint32_t> m_start;
    std::vector<Literal> m_representative{};
};
