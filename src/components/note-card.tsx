import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import type { Note } from "@/lib/notes";

type NoteCardProps = {
  note: Note;
  onDelete: (id: string) => void;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function NoteCard({ note, onDelete }: NoteCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <h2 className="min-w-0 break-words text-lg font-semibold text-slate-900">
          {note.title}
        </h2>
        <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
          {note.category}
        </span>
      </div>
      <p className="mt-3 line-clamp-5 flex-1 whitespace-pre-wrap break-words text-sm leading-6 text-slate-600">
        {note.content}
      </p>
      <div className="mt-5 space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <p>Created {formatDate(note.createdAt)}</p>
        {note.updatedAt !== note.createdAt && (
          <p>Updated {formatDate(note.updatedAt)}</p>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <Link
          href={`/notes/${note.id}/edit`}
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
        >
          <Pencil size={15} aria-hidden="true" />
          Edit
        </Link>
        <button
          type="button"
          onClick={() => onDelete(note.id)}
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
        >
          <Trash2 size={15} aria-hidden="true" />
          Delete
        </button>
      </div>
    </article>
  );
}
