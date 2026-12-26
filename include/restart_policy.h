#pragma once
#include <cstdint>
#include <algorithm>

class RestartPolicy {
public:
    constexpr void on_conflict(const std::uint32_t lbd, const std::uint32_t number_of_conflicts) {
        if (number_of_conflicts > m_phase_end) {
            m_restarts_allowed = !m_restarts_allowed;
            m_phase_length += PHASE_LENGTH_STEP;
            m_phase_end += m_phase_length;
        }

        // Initially, we have to weight both averages the same (usual 1/n) to not cause a scenario where
        // the recent one outpaces the long term one because we have seen too few conflicts
        const auto start_weight = 1.0 / number_of_conflicts;
        m_recent_lbd_average += std::max(start_weight, RECENT_LBD_WEIGHT) * (lbd - m_recent_lbd_average);
        m_long_term_lbd_average += std::max(start_weight, LONG_TERM_LBD_WEIGHT) * (lbd - m_long_term_lbd_average);
    }

    [[nodiscard]] constexpr auto should_restart() const {
        // Higher LBD is worse, if the clauses we have been learning recently are higher than
        // what we have seen over the "long term", we should do a restart in the hopes of
        // finding lower LBD clauses afterward.
        // `RESTART_MARGIN` says it's x % worse, e.g., 1.25 = 25 % worse
        return m_restarts_allowed && m_recent_lbd_average > RESTART_MARGIN * m_long_term_lbd_average;
    }

    constexpr void on_restart() {
        m_recent_lbd_average = {};
    }

    [[nodiscard]] constexpr auto recent_lbd_average() const {
        return m_recent_lbd_average;
    }

    [[nodiscard]] constexpr auto long_term_lbd_average() const {
        return m_long_term_lbd_average;
    }
private:
    static constexpr auto RECENT_LBD_WEIGHT = 1.0 / 32.0;
    static constexpr auto LONG_TERM_LBD_WEIGHT = 1.0 / 16384.0;
    static constexpr auto RESTART_MARGIN = 1.25;
    static constexpr auto PHASE_LENGTH_STEP = 1'000;

    double m_recent_lbd_average{0};
    double m_long_term_lbd_average{0};
    bool m_restarts_allowed{true};
    std::uint32_t m_phase_length{PHASE_LENGTH_STEP};
    std::uint32_t m_phase_end{PHASE_LENGTH_STEP};
};
