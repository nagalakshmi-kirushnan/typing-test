import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import MetricCard from "../components/MetricCard";
import { LOCAL_STORAGE_KEYS } from "../utils/constants";

function formatDate(isoDateString) {
  return new Date(isoDateString).toLocaleString();
}

function ResultPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [result, setResult] = useState(location.state?.result ?? null);

  useEffect(() => {
    if (result) {
      return;
    }

    const storedResult = window.localStorage.getItem(LOCAL_STORAGE_KEYS.lastResult);
    if (!storedResult) {
      return;
    }

    try {
      setResult(JSON.parse(storedResult));
    } catch (error) {
      console.error("Failed to parse previous result:", error);
    }
  }, [result]);

  if (!result) {
    return (
      <section className="surface-card mx-auto max-w-2xl text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">No Result Yet</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Complete a typing test first to view performance analytics.
        </p>
        <button
          type="button"
          onClick={() => navigate("/test")}
          className="mt-5 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400"
        >
          Start Test
        </button>
      </section>
    );
  }

  return (
    <div className="space-y-6 animate-fade-up">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Result Summary</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Attempt finished on {formatDate(result.createdAt)}.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Final WPM" value={result.wpm} helperText="Words per minute" tone="primary" />
        <MetricCard
          label="Accuracy"
          value={`${result.accuracy}%`}
          helperText="Precision score"
          tone="success"
        />
        <MetricCard label="Total Errors" value={result.errors} helperText="Mistyped + validation" tone="danger" />
      </section>

      <section className="surface-card">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Attempt Details</h2>
        <div className="mt-3 grid gap-2 text-sm text-slate-600 sm:grid-cols-2 dark:text-slate-300">
          <p>
            <span className="font-semibold text-slate-800 dark:text-slate-100">User:</span>{" "}
            {result.userName}
          </p>
          <p>
            <span className="font-semibold text-slate-800 dark:text-slate-100">Mode:</span>{" "}
            {result.mode === "data-entry" ? "Data Entry Mode" : "Paragraph Mode"}
          </p>
          <p>
            <span className="font-semibold text-slate-800 dark:text-slate-100">Duration:</span>{" "}
            {result.duration}s
          </p>
          <p>
            <span className="font-semibold text-slate-800 dark:text-slate-100">Recorded:</span>{" "}
            {formatDate(result.createdAt)}
          </p>
        </div>
      </section>

      <section className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => navigate("/test")}
          className="rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400"
        >
          Retry Test
        </button>
        <Link
          to="/dashboard"
          className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-500 hover:text-brand-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-300"
        >
          View Dashboard
        </Link>
      </section>
    </div>
  );
}

export default ResultPage;
