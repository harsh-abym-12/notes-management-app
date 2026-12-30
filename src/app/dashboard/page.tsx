import Link from "next/link";
import {
  ArrowRight,
  FileText,
  FolderOpen,
  Plus,
  Sparkles,
} from "lucide-react";
import { DashboardGreeting } from "@/components/dashboard-greeting";

const overviewCards = [
  {
    label: "Total notes",
    value: "0",
    detail: "Your saved notes will show up here",
    icon: FileText,
  },
  {
    label: "Categories",
    value: "0",
    detail: "Organize notes by topic",
    icon: FolderOpen,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <DashboardGreeting />
        <Link
          href="/notes/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
        >
          <Plus size={17} aria-hidden="true" />
          Create a note
        </Link>
      </div>

      <section
        aria-label="Notes overview"
        className="grid gap-4 sm:grid-cols-2"
      >
        {overviewCards.map((card) => {
          const Icon = card.icon;

          return (
            <article
              key={card.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">
                    {card.label}
                  </p>
                  <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                    {card.value}
                  </p>
                </div>
                <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                  <Icon size={19} aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-500">{card.detail}</p>
            </article>
          );
        })}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-indigo-600" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-slate-900">
            Recently created
          </h2>
        </div>
        <div className="mt-6 rounded-xl bg-slate-50 px-5 py-10 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm">
            <FileText size={22} aria-hidden="true" />
          </span>
          <h3 className="mt-4 font-semibold text-slate-900">No notes yet</h3>
          <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-slate-600">
            Create your first note and it will appear here for quick access.
          </p>
          <Link
            href="/notes/new"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-800"
          >
            Start with a new note
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
