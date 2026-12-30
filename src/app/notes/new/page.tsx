"use client";

import { useRouter } from "next/navigation";
import { NoteForm } from "@/components/note-form";
import { PageHeading } from "@/components/page-heading";
import { useNotes } from "@/components/notes-provider";
import type { NoteFormValues } from "@/lib/notes";

export default function NewNotePage() {
  const router = useRouter();
  const { createNote } = useNotes();

  function handleSave(values: NoteFormValues) {
    createNote(values);
    router.push("/notes");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <PageHeading
        title="Create a note"
        description="Capture an idea, add a category, and keep it close at hand."
      />
      <NoteForm submitLabel="Save note" onSave={handleSave} />
    </div>
  );
}
