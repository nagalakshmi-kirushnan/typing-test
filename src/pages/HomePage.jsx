import { Link, useNavigate } from "react-router-dom";
import heroGrid from "../assets/hero-grid.svg";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { LOCAL_STORAGE_KEYS } from "../utils/constants";

const featureCards = [
  {
    title: "Typing Accuracy Tracker",
    description:
      "Live comparison with instant green/red character highlighting so you can correct mistakes quickly.",
  },
  {
    title: "Data Entry Simulation",
    description:
      "Practice realistic Name, Address, and Phone form completion exactly like data-entry workflows.",
  },
  {
    title: "Result Insights",
    description:
      "Track best score, average WPM, and previous attempts from your personal dashboard.",
  },
];

function HomePage() {
  const navigate = useNavigate();
  const [userName, setUserName] = useLocalStorage(
    LOCAL_STORAGE_KEYS.userName,
    "Guest Typist",
  );

  const handleStart = (event) => {
    event.preventDefault();
    navigate("/test");
  };

  return (
    <div className="space-y-8 animate-fade-up">
      <section className="surface-card relative overflow-hidden">
        <img
          src={heroGrid}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 dark:opacity-20"
        />
        <div className="relative grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-5">
            <span className="inline-flex rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-900/60 dark:text-brand-200">
              React + Vite + Tailwind
            </span>
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
              Data Entry Typing Test Platform
            </h1>
            <p className="max-w-xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
              Measure speed and precision using timed typing tests and practical data-entry
              records. Choose your timer, start typing, and improve with actionable performance
              insights.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate("/test")}
                className="rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400"
              >
                Start Test
              </button>
              <Link
                to="/dashboard"
                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-300"
              >
                Open Dashboard
              </Link>
            </div>
          </div>

          <form onSubmit={handleStart} className="surface-card border-brand-100 dark:border-brand-800">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Quick Setup</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Choose your display name and jump straight into the test.
            </p>
            <label className="mt-4 block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Display Name
              <input
                className="input-shell mt-2"
                value={userName}
                onChange={(event) => setUserName(event.target.value)}
                placeholder="Type your name"
                maxLength={32}
                required
              />
            </label>
            <button
              type="submit"
              className="mt-4 w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
            >
              Start 60s Test
            </button>
          </form>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {featureCards.map((card) => (
          <article key={card.title} className="surface-card">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{card.title}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{card.description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

export default HomePage;
