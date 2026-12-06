#pragma once

#include <cstdint>
#include <vector>
#include "literal.h"
#include "verify.h"

class MaxHeap {
public:
    constexpr explicit MaxHeap(const std::size_t number_of_variables)
        : m_activity(number_of_variables, 0.0), m_variable_to_index(number_of_variables, INDEX_NOT_PRESENT) {
        m_max_heap.reserve(number_of_variables);
    }

    [[nodiscard]] constexpr bool empty() const { return m_max_heap.empty(); }
    [[nodiscard]] constexpr std::size_t size() const { return m_max_heap.size(); }

    [[nodiscard]] constexpr Variable top() const {
        VERIFY(!m_max_heap.empty());
        return m_max_heap.front();
    }

    [[nodiscard]] constexpr double activity(const Variable variable) const { return m_activity[variable.index]; }

    constexpr void push(const Variable variable) {
        VERIFY_EQ(m_variable_to_index[variable.index], INDEX_NOT_PRESENT);

        m_variable_to_index[variable.index] = static_cast<IndexType>(m_max_heap.size());
        m_max_heap.push_back(variable);
        sift_up(m_variable_to_index[variable.index]);
    }

    constexpr Variable removeMax() {
        const auto node = m_max_heap[0];
        m_max_heap[0] = m_max_heap.back();
        m_variable_to_index[m_max_heap[0].index] = 0;
        m_variable_to_index[node.index] = INDEX_NOT_PRESENT;
        m_max_heap.pop_back();

        if (m_max_heap.size() > 1) {
            sift_down(0);
        }

        return node;
    }

    [[nodiscard]] constexpr bool contains(const Variable variable) const {
        return m_variable_to_index[variable.index] != INDEX_NOT_PRESENT;
    }

    constexpr double bump(const Variable variable, const double increment) {
        const auto new_activity = m_activity[variable.index] += increment;
        if (contains(variable)) {
            sift_up(m_variable_to_index[variable.index]);
        }
        return new_activity;
    }

    constexpr void scale(const double factor) {
        for (auto& activity : m_activity) {
            activity *= factor;
        }
    }
private:
    using IndexType = std::uint32_t;
    static constexpr auto INDEX_NOT_PRESENT = static_cast<IndexType>(-1);

    static constexpr IndexType LEFT(const IndexType i) { return 2 * i + 1; }
    static constexpr IndexType RIGHT(const IndexType i) { return 2 * i + 2; }
    static constexpr IndexType PARENT(const IndexType i) { return (i - 1) / 2; }

    [[nodiscard]] constexpr double activity_at(const IndexType i) const { return m_activity[m_max_heap[i].index]; }

    constexpr void sift_up(IndexType idx) {
        const auto node = m_max_heap[idx];
        const auto node_activity = m_activity[node.index];
        while (idx > 0) {
            const auto parent = PARENT(idx);
            if (!(activity_at(parent) < node_activity)) {
                break;
            }
            m_max_heap[idx] = m_max_heap[parent];
            m_variable_to_index[m_max_heap[idx].index] = idx;
            idx = parent;
        }
        m_max_heap[idx] = node;
        m_variable_to_index[node.index] = idx;
    }

    constexpr void sift_down(IndexType idx) {
        const auto n = static_cast<IndexType>(m_max_heap.size());
        const auto node = m_max_heap[idx];
        const auto node_activity = m_activity[node.index];

        while (LEFT(idx) < n) {
            const auto left  = LEFT(idx);
            const auto right = RIGHT(idx);
            const auto child = right < n && activity_at(right) > activity_at(left) ? right : left;

            if (!(activity_at(child) > node_activity)) {
                break;
            }

            m_max_heap[idx] = m_max_heap[child];
            m_variable_to_index[m_max_heap[idx].index] = idx;
            idx = child;
        }

        m_max_heap[idx] = node;
        m_variable_to_index[node.index] = idx;
    }

    std::vector<double> m_activity;
    std::vector<Variable> m_max_heap;
    std::vector<IndexType> m_variable_to_index;
};
