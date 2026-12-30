import Link from "next/link";
import { FileText, LayoutDashboard, Search } from "lucide-react";

const features = [
  {
    title: "Keep ideas together",
    description:
      "Create notes with clear titles and categories for the things you want to remember.",
    icon: FileText,
  },
  {
    title: "Find the right note",
    description:
      "Search by title and filter by category instead of scrolling through everything.",
    icon: Search,
  },
  {
    title: "See what matters",
    description:
      "Use a simple dashboard to see your notes and revisit recent ideas quickly.",
    icon: LayoutDashboard,
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl">
      <header className="flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900"
          aria-label="Notes home"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <FileText size={19} aria-hidden="true" />
          </span>
          Notes
        </Link>
        <Link
          href="/login"
          className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-white"
        >
          Log in
        </Link>
      </header>

      <main>
        <section className="py-16 text-center sm:py-24">
          <span className="inline-flex rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            A simpler way to remember
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Make space for your next good idea.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Notes is a focused place to capture thoughts, organize them by
            category, and find them again when you need them.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              Get started
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Log in to your notes
            </Link>
          </div>
        </section>

        <section aria-labelledby="features-heading" className="pb-16 sm:pb-24">
          <div className="text-center">
            <h2
              id="features-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              Everything you need to stay organized
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Thoughtful basics, without the clutter.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        Notes is a browser-based learning demo. It is not production
        authentication or storage.
      </footer>
    </div>
  );
}
