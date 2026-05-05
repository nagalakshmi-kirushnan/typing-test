import { NavLink } from "react-router-dom";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { LOCAL_STORAGE_KEYS } from "../utils/constants";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/test", label: "Typing Test" },
  { path: "/dashboard", label: "Dashboard" },
  { path: "/leaderboard", label: "Leaderboard" },
];

function Navbar() {
  const [userName] = useLocalStorage(LOCAL_STORAGE_KEYS.userName, "Guest Typist");

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-colors duration-300 dark:border-slate-700 dark:bg-slate-950/75">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="space-y-1">
          <NavLink
            to="/"
            className="text-lg font-bold tracking-tight text-slate-900 transition hover:text-brand-700 dark:text-white dark:hover:text-brand-300"
          >
            Data Entry Typing Test
          </NavLink>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Logged in as {userName || "Guest Typist"}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                [
                  "rounded-full px-3 py-2 text-sm font-semibold transition duration-200",
                  isActive
                    ? "bg-brand-500 text-white shadow-md shadow-brand-500/25 dark:bg-brand-400 dark:text-slate-950"
                    : "text-slate-600 hover:bg-slate-100 hover:text-brand-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-brand-300",
                ].join(" ")
              }
            >
              {item.label}
            </NavLink>
          ))}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
