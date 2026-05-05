import { useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { LEADERBOARD_SEED, LOCAL_STORAGE_KEYS } from "../utils/constants";

function LeaderboardPage() {
  const [history] = useLocalStorage(LOCAL_STORAGE_KEYS.history, []);
  const [userName] = useLocalStorage(LOCAL_STORAGE_KEYS.userName, "Guest Typist");

  const leaderboardRows = useMemo(() => {
    const rows = [...LEADERBOARD_SEED];

    if (history.length) {
      const bestAttempt = history.reduce((best, currentAttempt) =>
        currentAttempt.wpm > best.wpm ? currentAttempt : best,
      );

      rows.push({
        name: userName || "You",
        wpm: bestAttempt.wpm,
        accuracy: bestAttempt.accuracy,
        tests: history.length,
        isCurrentUser: true,
      });
    }

    return rows
      .sort((a, b) => b.wpm - a.wpm || b.accuracy - a.accuracy)
      .slice(0, 10)
      .map((row, index) => ({
        ...row,
        rank: index + 1,
      }));
  }, [history, userName]);

  return (
    <div className="space-y-6 animate-fade-up">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Leaderboard</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Top performers ranked by Words Per Minute (WPM).
        </p>
      </header>

      <section className="surface-card overflow-hidden">
        <div className="-mx-5 overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-100/70 dark:bg-slate-800/70">
              <tr>
                <th className="table-head-cell">Rank</th>
                <th className="table-head-cell">User</th>
                <th className="table-head-cell">WPM</th>
                <th className="table-head-cell">Accuracy</th>
                <th className="table-head-cell">Tests</th>
              </tr>
            </thead>
            <tbody>
              {leaderboardRows.map((row) => (
                <tr
                  key={`${row.name}-${row.rank}`}
                  className="border-t border-slate-200/80 transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800/60"
                >
                  <td className="table-body-cell">
                    <span
                      className={[
                        "inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold",
                        row.rank <= 3
                          ? "bg-amber-200 text-amber-900 dark:bg-amber-500/30 dark:text-amber-100"
                          : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-100",
                      ].join(" ")}
                    >
                      {row.rank}
                    </span>
                  </td>
                  <td className="table-body-cell font-semibold">
                    {row.name}
                    {row.isCurrentUser ? (
                      <span className="ml-2 rounded-full bg-brand-100 px-2 py-0.5 text-xs text-brand-700 dark:bg-brand-900/50 dark:text-brand-200">
                        You
                      </span>
                    ) : null}
                  </td>
                  <td className="table-body-cell font-semibold text-brand-700 dark:text-brand-300">
                    {row.wpm}
                  </td>
                  <td className="table-body-cell">{row.accuracy}%</td>
                  <td className="table-body-cell">{row.tests}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default LeaderboardPage;
