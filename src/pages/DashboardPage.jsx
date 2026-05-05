import { Link } from "react-router-dom";
import MetricCard from "../components/MetricCard";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { LOCAL_STORAGE_KEYS } from "../utils/constants";
import { calculateAverage } from "../utils/metrics";

function formatDate(isoDateString) {
  return new Date(isoDateString).toLocaleString();
}

function DashboardPage() {
  const [history] = useLocalStorage(LOCAL_STORAGE_KEYS.history, []);
  const bestWpm = history.length ? Math.max(...history.map((attempt) => attempt.wpm)) : 0;
  const averageWpm = calculateAverage(history.map((attempt) => attempt.wpm));
  const averageAccuracy = calculateAverage(history.map((attempt) => attempt.accuracy));

  return (
    <div className="space-y-6 animate-fade-up">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">User Dashboard</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Review your recent attempts and track performance improvements over time.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="Best WPM" value={bestWpm} helperText="Fastest attempt" tone="primary" />
        <MetricCard label="Average WPM" value={averageWpm} helperText="Across all tests" tone="success" />
        <MetricCard
          label="Average Accuracy"
          value={`${averageAccuracy}%`}
          helperText="Precision trend"
          tone="default"
        />
        <MetricCard
          label="Total Tests"
          value={history.length}
          helperText="Attempts completed"
          tone="default"
        />
      </section>

      <section className="surface-card overflow-hidden">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Previous Results
          </h2>
          <Link
            to="/test"
            className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-brand-500 hover:text-brand-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-300"
          >
            Start New Test
          </Link>
        </div>

        {history.length ? (
          <div className="-mx-5 overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-slate-100/70 dark:bg-slate-800/60">
                <tr>
                  <th className="table-head-cell">Date</th>
                  <th className="table-head-cell">Mode</th>
                  <th className="table-head-cell">Duration</th>
                  <th className="table-head-cell">WPM</th>
                  <th className="table-head-cell">Accuracy</th>
                  <th className="table-head-cell">Errors</th>
                </tr>
              </thead>
              <tbody>
                {history.map((attempt) => (
                  <tr
                    key={attempt.id}
                    className="border-t border-slate-200/80 transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800/60"
                  >
                    <td className="table-body-cell">{formatDate(attempt.createdAt)}</td>
                    <td className="table-body-cell">
                      {attempt.mode === "data-entry" ? "Data Entry" : "Paragraph"}
                    </td>
                    <td className="table-body-cell">{attempt.duration}s</td>
                    <td className="table-body-cell font-semibold text-brand-700 dark:text-brand-300">
                      {attempt.wpm}
                    </td>
                    <td className="table-body-cell">{attempt.accuracy}%</td>
                    <td className="table-body-cell">{attempt.errors}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 px-4 py-10 text-center dark:border-slate-700">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No attempts recorded yet. Start your first test to see dashboard analytics.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default DashboardPage;
