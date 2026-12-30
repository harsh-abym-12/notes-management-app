"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "@/components/auth-provider";
import type { Note, NoteFormValues } from "@/lib/notes";

type NoteNotice = {
  userId: string;
  kind: "success" | "error";
  message: string;
};

type NotesContextValue = {
  notes: Note[];
  notice: Omit<NoteNotice, "userId"> | null;
  createNote: (values: NoteFormValues) => Note;
  updateNote: (id: string, values: NoteFormValues) => boolean;
  deleteNote: (id: string) => boolean;
  clearNotice: () => void;
};

const NotesContext = createContext<NotesContextValue | null>(null);
const EMPTY_NOTES: Note[] = [];

export function NotesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [notesByUser, setNotesByUser] = useState<Record<string, Note[]>>({});
  const [savedNotice, setSavedNotice] = useState<NoteNotice | null>(null);
  const notes = user ? notesByUser[user.id] ?? EMPTY_NOTES : EMPTY_NOTES;
  const notice = useMemo(
    () =>
      user && savedNotice?.userId === user.id
        ? { kind: savedNotice.kind, message: savedNotice.message }
        : null,
    [savedNotice, user],
  );

  const createNote = useCallback(
    (values: NoteFormValues) => {
      if (!user) {
        throw new Error("Log in before creating a note.");
      }

      const timestamp = new Date().toISOString();
      const note: Note = {
        ...values,
        id: window.crypto.randomUUID(),
        createdAt: timestamp,
        updatedAt: timestamp,
      };

      setNotesByUser((current) => ({
        ...current,
        [user.id]: [note, ...(current[user.id] ?? [])],
      }));
      setSavedNotice({
        userId: user.id,
        kind: "success",
        message: "Note created successfully.",
      });

      return note;
    },
    [user],
  );

  const updateNote = useCallback(
    (id: string, values: NoteFormValues) => {
      if (!user) {
        throw new Error("Log in before editing a note.");
      }

      const existingNote = notes.find((note) => note.id === id);

      if (!existingNote) {
        return false;
      }

      const updatedAt = new Date().toISOString();
      setNotesByUser((current) => ({
        ...current,
        [user.id]: (current[user.id] ?? []).map((note) =>
          note.id === id ? { ...note, ...values, updatedAt } : note,
        ),
      }));
      setSavedNotice({
        userId: user.id,
        kind: "success",
        message: "Note updated successfully.",
      });

      return true;
    },
    [notes, user],
  );

  const deleteNote = useCallback(
    (id: string) => {
      if (!user) {
        throw new Error("Log in before deleting a note.");
      }

      if (!notes.some((note) => note.id === id)) {
        return false;
      }

      setNotesByUser((current) => ({
        ...current,
        [user.id]: (current[user.id] ?? []).filter((note) => note.id !== id),
      }));
      setSavedNotice({
        userId: user.id,
        kind: "success",
        message: "Note deleted successfully.",
      });

      return true;
    },
    [notes, user],
  );

  const clearNotice = useCallback(() => setSavedNotice(null), []);

  const value = useMemo(
    () => ({ notes, notice, createNote, updateNote, deleteNote, clearNotice }),
    [notes, notice, createNote, updateNote, deleteNote, clearNotice],
  );

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}

export function useNotes() {
  const context = useContext(NotesContext);

  if (context === null) {
    throw new Error("useNotes must be used inside a NotesProvider.");
  }

  return context;
}
