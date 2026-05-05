function MetricCard({ label, value, helperText, tone = "default" }) {
  const toneClassMap = {
    default:
      "border-slate-200 bg-white/90 text-slate-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100",
    primary:
      "border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-700/50 dark:bg-sky-950/40 dark:text-sky-100",
    success:
      "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-700/50 dark:bg-emerald-950/40 dark:text-emerald-100",
    danger:
      "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-700/50 dark:bg-rose-950/40 dark:text-rose-100",
  };

  return (
    <article
      className={[
        "rounded-2xl border p-4 shadow-soft transition duration-300 hover:-translate-y-0.5",
        toneClassMap[tone] ?? toneClassMap.default,
      ].join(" ")}
    >
      <p className="text-xs uppercase tracking-wide text-current/70">{label}</p>
      <p className="mt-2 text-2xl font-bold">{value}</p>
      {helperText ? <p className="mt-1 text-xs text-current/70">{helperText}</p> : null}
    </article>
  );
}

export default MetricCard;
