import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="surface-card mx-auto max-w-2xl text-center animate-fade-up">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Page Not Found</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        The page you are looking for does not exist or was moved.
      </p>
      <Link
        to="/"
        className="mt-5 inline-flex rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400"
      >
        Back to Home
      </Link>
    </section>
  );
}

export default NotFoundPage;
