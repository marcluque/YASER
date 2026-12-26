#include <cstdlib>
#include <format>
#include <locale>

#include "log.h"
#include "formula.h"
#include "dimacs_parser.h"
#include "dpll.h"

namespace {

struct ThousandsSeparator final : std::numpunct<char> {
protected:
    [[nodiscard]] char do_thousands_sep() const override { return ','; }
    [[nodiscard]] std::string do_grouping() const override { return "\3"; }
};

[[nodiscard]] std::string format_count(const std::size_t count) {
    static const std::locale locale{std::locale::classic(), new ThousandsSeparator};
    return std::format(locale, "{:L}", count);
}

[[nodiscard]] constexpr auto format_time_ns(const double nanoseconds) {
    if (nanoseconds < 1'000.0) {
        return std::format("{:.3f} ns", nanoseconds);
    }
    if (nanoseconds < 1'000'000.0) {
        return std::format("{:.3f} µs", nanoseconds / 1'000.0);
    }
    if (nanoseconds < 1'000'000'000.0) {
        return std::format("{:.3f} ms", nanoseconds / 1'000'000.0);
    }

    return std::format("{:.3f} s", nanoseconds / 1'000'000'000.0);
}

void print_solver_stats(Formula& formula) {
    const auto average_learnt_clause_length = (formula.number_of_learnt_literals() - formula.number_of_minimized_literals()) / std::max(formula.number_of_conflicts(), std::uint32_t{1});

    std::print("\n============================[ Solver Statistics ]============================\n");
    std::println("|                                                                           |");
    std::print("|  {:<27} {:>12}                                 |\n", "Variables:", format_count(formula.number_of_variables()));
    std::print("|  {:<27} {:>12}                                 |\n", "Clauses:", format_count(formula.number_of_input_clauses()));
    std::print("|  {:<27} {:>12}                                 |\n", "Conflicts:", format_count(formula.number_of_conflicts()));
    std::print("|  {:<27} {:>12}                                 |\n", "Decisions:", format_count(formula.number_of_decisions()));
    std::print("|  {:<27} {:>12}                                 |\n", "Propagations:", format_count(formula.number_of_propagations()));
    std::print("|  {:<27} {:>12}                                 |\n", "Deleted clauses:", format_count(formula.number_of_deleted_clauses()));
    std::print("|  {:<27} {:>12}                                 |\n", "Kept learnt clauses:", format_count(formula.number_of_kept_learnt_clauses()));
    std::print("|  {:<27} {:>12}                                 |\n", "Avg learnt clause length:", average_learnt_clause_length);
    std::print("|  {:<27} {:>12}                                 |\n", "Restarts:", format_count(formula.number_of_restarts()));
    std::print("|  {:<27} {:>12}                                 |\n", "Learnt literals:", format_count(formula.number_of_learnt_literals()));
    std::print("|  {:<27} {:>12}                                 |\n", "Minimized literals:", format_count(formula.number_of_minimized_literals()));
    std::print("|  {:<27} {:>12}                                 |\n", "Parse time:", format_time_ns(formula.parse_time()));
    std::print("|  {:<27} {:>12}                                 |\n", "CPU time:", format_time_ns(formula.cpu_time()));
    std::println("|                                                                           |");
    std::print("=============================================================================\n\n");
}

void print_assignment_trail(Formula& formula) {
#ifdef YASER_DEBUG
    // Format the assignment trail for printing (remove trailing ", ")
    std::string assignment_trail;
    for (const auto& assignment : formula.assignment_trail()) {
        assignment_trail += std::format("x_{}={}@{}, ", assignment.variable.index, std::to_underlying(assignment.value), assignment.decision_level);
    }
    assignment_trail.pop_back();
    assignment_trail.pop_back();

    INFO_LOG("Assignment trail: {}", assignment_trail);
#endif
}

} // namespace

int main([[maybe_unused]] int argc, char** argv) {
    DEBUG_LOG("Input file {}", argv[1]);
    //parse_time
    const auto start_parse_time = std::chrono::high_resolution_clock::now();
    Formula formula = DimacsParser::parse_formula(std::filesystem::path(argv[1]));
    const auto end_parse_time = std::chrono::high_resolution_clock::now();
    // TODO: Use narrow from gsl
    formula.parse_time() = static_cast<double>(std::chrono::duration_cast<std::chrono::nanoseconds>(end_parse_time - start_parse_time).count());

    DEBUG_LOG("Parsed formula {}", formula);

    const auto start_run_time = std::chrono::high_resolution_clock::now();
    const auto result = DPLL::run(formula);
    const auto end_run_time = std::chrono::high_resolution_clock::now();
    // TODO: Use narrow from gsl
    formula.cpu_time() = static_cast<double>(std::chrono::duration_cast<std::chrono::nanoseconds>(end_run_time - start_run_time).count());

    print_assignment_trail(formula);

    print_solver_stats(formula);

    std::println("s {}", result ? "SATISFIABLE" : "UNSATISFIABLE");

#ifdef YASER_DEBUG
    if (result && !formula.is_assignment_trail_valid()) {
        return EXIT_FAILURE;
    }
#endif

    return EXIT_SUCCESS;
}
