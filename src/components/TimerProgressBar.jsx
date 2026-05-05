function formatTime(secondsLeft) {
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function TimerProgressBar({ timeLeft, totalSeconds, isRunning }) {
  const progress = Math.max(0, Math.min(100, (timeLeft / totalSeconds) * 100));
  const barColorClass =
    progress > 50 ? "bg-emerald-500" : progress > 20 ? "bg-amber-500" : "bg-rose-500";

  return (
    <section className="surface-card">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-100">Timer</p>
        <p className="text-sm font-bold text-brand-700 dark:text-brand-300">
          {formatTime(timeLeft)}
        </p>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className={`h-full ${barColorClass} transition-all duration-500`}
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        {isRunning ? "Test in progress..." : "Press Start Test to begin."}
      </p>
    </section>
  );
}

export default TimerProgressBar;
