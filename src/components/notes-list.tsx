"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FileText, Plus, Search, X } from "lucide-react";
import { NoteCard } from "@/components/note-card";
import { PageHeading } from "@/components/page-heading";
import { useNotes } from "@/components/notes-provider";
import { NOTE_CATEGORIES, type NoteCategory } from "@/lib/notes";

function isNoteCategory(value: string): value is NoteCategory {
  return NOTE_CATEGORIES.some((category) => category === value);
}

export function NotesList() {
  const { notes, storageError, notice, clearNotice, deleteNote } = useNotes();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<NoteCategory | "all">("all");
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const filteredNotes = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return [...notes]
      .filter((note) => {
        const matchesTitle = note.title.toLowerCase().includes(normalizedSearch);
        const matchesCategory = category === "all" || note.category === category;
        return matchesTitle && matchesCategory;
      })
      .sort(
        (first, second) =>
          new Date(second.createdAt).getTime() -
          new Date(first.createdAt).getTime(),
      );
  }, [notes, search, category]);

  function handleDelete(id: string) {
    setDeleteError(null);

    if (!window.confirm("Delete this note? This action cannot be undone.")) {
      return;
    }

    if (!deleteNote(id)) {
      setDeleteError("This note no longer exists. Refresh the notes list.");
    }
  }

  return (
    <div className="space-y-8">
      <PageHeading
        title="My notes"
        description="A clear overview of your ideas, reminders, and plans."
        action={
          <Link
            href="/notes/new"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
          >
            <Plus size={17} aria-hidden="true" />
            Create a note
          </Link>
        }
      />

      {notice && (
        <div
          role={notice.kind === "error" ? "alert" : "status"}
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
            notice.kind === "error"
              ? "border-red-200 bg-red-50 text-red-800"
              : "border-emerald-200 bg-emerald-50 text-emerald-800"
          }`}
        >
          <span>{notice.message}</span>
          <button
            type="button"
            onClick={clearNotice}
            aria-label="Dismiss message"
            className="rounded p-1 hover:bg-black/5"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}
      {deleteError && (
        <p role="alert" className="text-sm text-red-700">
          {deleteError}
        </p>
      )}
      {storageError && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {storageError}
        </p>
      )}

      <section
        aria-label="Search and filter notes"
        className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row"
      >
        <label className="relative flex-1">
          <span className="sr-only">Search notes by title</span>
          <Search
            size={17}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search notes by title"
            className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </label>
        <label className="sm:w-52">
          <span className="sr-only">Filter by category</span>
          <select
            value={category}
            onChange={(event) => {
              const value = event.target.value;
              setCategory(value === "all" || !isNoteCategory(value) ? "all" : value);
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            <option value="all">All categories</option>
            {NOTE_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </section>

      {storageError ? null : notes.length === 0 ? (
        <section className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-slate-50 text-slate-400">
            <FileText size={22} aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            Your notes start here
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
            Create a note to collect an idea or reminder. You can organize it
            with a category and find it later with search.
          </p>
          <Link
            href="/notes/new"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Plus size={17} aria-hidden="true" />
            Create your first note
          </Link>
        </section>
      ) : filteredNotes.length === 0 ? (
        <section className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
          <h2 className="font-semibold text-slate-900">No matching notes</h2>
          <p className="mt-2 text-sm text-slate-600">
            Try a different title search or category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("all");
            }}
            className="mt-4 text-sm font-semibold text-indigo-700 hover:text-indigo-800"
          >
            Clear filters
          </button>
        </section>
      ) : (
        <>
          <p className="text-sm text-slate-600">
            Showing {filteredNotes.length} of {notes.length}{" "}
            {notes.length === 1 ? "note" : "notes"}
          </p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredNotes.map((note) => (
              <NoteCard key={note.id} note={note} onDelete={handleDelete} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
