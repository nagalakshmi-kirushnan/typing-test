import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function AppShell() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute -left-24 top-16 h-56 w-56 rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-500/20" />
      <div className="pointer-events-none absolute -right-20 top-40 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl dark:bg-sky-500/20" />
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 pb-14 pt-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}

export default AppShell;
