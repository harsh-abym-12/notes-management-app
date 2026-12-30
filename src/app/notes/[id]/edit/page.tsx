"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FileQuestion } from "lucide-react";
import { NoteForm } from "@/components/note-form";
import { PageHeading } from "@/components/page-heading";
import { useNotes } from "@/components/notes-provider";
import type { NoteFormValues } from "@/lib/notes";

export default function EditNotePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { notes, updateNote } = useNotes();
  const note = notes.find((item) => item.id === id);

  function handleSave(values: NoteFormValues) {
    if (!updateNote(id, values)) {
      throw new Error("This note no longer exists. Return to the notes list.");
    }

    router.push("/notes");
  }

  if (!note) {
    return (
      <section
        role="alert"
        className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm"
      >
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-slate-50 text-slate-400">
          <FileQuestion size={22} aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-xl font-semibold text-slate-900">
          Note not found
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          This note may have been deleted, or it may not be available in this
          session yet.
        </p>
        <Link
          href="/notes"
          className="mt-5 inline-flex rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Return to my notes
        </Link>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <PageHeading
        title="Edit note"
        description="Update the title, content, or category for this note."
      />
      <NoteForm
        key={note.id}
        initialValues={{
          title: note.title,
          content: note.content,
          category: note.category,
        }}
        submitLabel="Save changes"
        onSave={handleSave}
      />
    </div>
  );
}
