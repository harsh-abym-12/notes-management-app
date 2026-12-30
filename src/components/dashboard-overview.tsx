"use client";

import Link from "next/link";
import { ArrowRight, FileText, FolderOpen, Sparkles } from "lucide-react";
import { useMemo } from "react";
import { useNotes } from "@/components/notes-provider";

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
  }).format(new Date(value));
}

export function DashboardOverview() {
  const { notes, storageError } = useNotes();
  const recentNotes = useMemo(
    () =>
      [...notes]
        .sort(
          (first, second) =>
            new Date(second.createdAt).getTime() -
            new Date(first.createdAt).getTime(),
        )
        .slice(0, 3),
    [notes],
  );
  const categoryCount = new Set(notes.map((note) => note.category)).size;
  const overviewCards = [
    {
      label: "Total notes",
      value: notes.length,
      detail: notes.length === 1 ? "1 note saved" : `${notes.length} notes saved`,
      icon: FileText,
    },
    {
      label: "Categories",
      value: categoryCount,
      detail: "Categories currently in use",
      icon: FolderOpen,
    },
  ];

  return (
    <>
      {storageError && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {storageError}
        </p>
      )}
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
        {recentNotes.length === 0 ? (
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
        ) : (
          <ul className="mt-5 divide-y divide-slate-100">
            {recentNotes.map((note) => (
              <li key={note.id}>
                <Link
                  href={`/notes/${note.id}/edit`}
                  className="flex flex-col gap-1 py-4 transition-colors hover:text-indigo-700 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-medium text-slate-900">{note.title}</span>
                  <span className="text-sm text-slate-500">
                    {note.category} · {formatDate(note.createdAt)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
