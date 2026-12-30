"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { z } from "zod";
import { useAuth } from "@/components/auth-provider";
import { noteSchema, type Note, type NoteFormValues } from "@/lib/notes";

const NOTES_CHANGE_EVENT = "notes-demo-notes-change";
const EMPTY_SNAPSHOT = JSON.stringify({ notes: [], error: null });
const storedNoteSchema = noteSchema.extend({
  id: z.string().uuid(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
const storedNotesSchema = z.array(storedNoteSchema);
const notesSnapshotSchema = z.object({
  notes: storedNotesSchema,
  error: z.string().nullable(),
});

type NoteNotice = {
  userId: string;
  kind: "success" | "error";
  message: string;
};

type NotesContextValue = {
  notes: Note[];
  storageError: string | null;
  notice: Omit<NoteNotice, "userId"> | null;
  createNote: (values: NoteFormValues) => Note;
  updateNote: (id: string, values: NoteFormValues) => boolean;
  deleteNote: (id: string) => boolean;
  clearNotice: () => void;
};

const NotesContext = createContext<NotesContextValue | null>(null);

function notesStorageKey(userId: string) {
  return `notes-demo-notes-v1:${userId}`;
}

function subscribeToNotesChanges(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(NOTES_CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(NOTES_CHANGE_EVENT, callback);
  };
}

function getClientSnapshot(userId: string | null) {
  if (!userId) {
    return EMPTY_SNAPSHOT;
  }

  try {
    const raw = window.localStorage.getItem(notesStorageKey(userId));

    if (raw === null) {
      return EMPTY_SNAPSHOT;
    }

    let parsed: unknown;

    try {
      parsed = JSON.parse(raw);
    } catch {
      return JSON.stringify({
        notes: [],
        error:
          "Saved notes data is unreadable. Clear this account's notes data in browser storage, then try again.",
      });
    }

    const result = storedNotesSchema.safeParse(parsed);

    if (!result.success) {
      return JSON.stringify({
        notes: [],
        error:
          "Saved notes data is invalid. Clear this account's notes data in browser storage, then try again.",
      });
    }

    return JSON.stringify({ notes: result.data, error: null });
  } catch {
    return JSON.stringify({
      notes: [],
      error:
        "Browser storage is unavailable. Enable local storage for this site and try again.",
    });
  }
}

function saveNotes(userId: string, notes: Note[]) {
  try {
    window.localStorage.setItem(notesStorageKey(userId), JSON.stringify(notes));
  } catch {
    throw new Error(
      "Unable to save notes in this browser. Check the browser's storage settings.",
    );
  }

  window.dispatchEvent(new Event(NOTES_CHANGE_EVENT));
}

export function NotesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [savedNotice, setSavedNotice] = useState<NoteNotice | null>(null);
  const serializedSnapshot = useSyncExternalStore(
    subscribeToNotesChanges,
    () => getClientSnapshot(user?.id ?? null),
    () => EMPTY_SNAPSHOT,
  );
  const snapshot = useMemo(
    () => notesSnapshotSchema.parse(JSON.parse(serializedSnapshot)),
    [serializedSnapshot],
  );
  const { notes, error: storageError } = snapshot;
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
      if (storageError) {
        throw new Error(storageError);
      }

      const timestamp = new Date().toISOString();
      const note: Note = {
        ...values,
        id: window.crypto.randomUUID(),
        createdAt: timestamp,
        updatedAt: timestamp,
      };

      saveNotes(user.id, [note, ...notes]);
      setSavedNotice({
        userId: user.id,
        kind: "success",
        message: "Note created successfully.",
      });

      return note;
    },
    [notes, storageError, user],
  );

  const updateNote = useCallback(
    (id: string, values: NoteFormValues) => {
      if (!user) {
        throw new Error("Log in before editing a note.");
      }
      if (storageError) {
        throw new Error(storageError);
      }

      const existingNote = notes.find((note) => note.id === id);

      if (!existingNote) {
        return false;
      }

      const updatedAt = new Date().toISOString();
      saveNotes(
        user.id,
        notes.map((note) =>
          note.id === id ? { ...note, ...values, updatedAt } : note,
        ),
      );
      setSavedNotice({
        userId: user.id,
        kind: "success",
        message: "Note updated successfully.",
      });

      return true;
    },
    [notes, storageError, user],
  );

  const deleteNote = useCallback(
    (id: string) => {
      if (!user) {
        throw new Error("Log in before deleting a note.");
      }
      if (storageError) {
        throw new Error(storageError);
      }

      if (!notes.some((note) => note.id === id)) {
        return false;
      }

      saveNotes(
        user.id,
        notes.filter((note) => note.id !== id),
      );
      setSavedNotice({
        userId: user.id,
        kind: "success",
        message: "Note deleted successfully.",
      });

      return true;
    },
    [notes, storageError, user],
  );

  const clearNotice = useCallback(() => setSavedNotice(null), []);

  const value = useMemo(
    () => ({
      notes,
      storageError,
      notice,
      createNote,
      updateNote,
      deleteNote,
      clearNotice,
    }),
    [
      notes,
      storageError,
      notice,
      createNote,
      updateNote,
      deleteNote,
      clearNotice,
    ],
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
