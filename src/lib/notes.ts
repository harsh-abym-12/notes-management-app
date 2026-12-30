import { z } from "zod";

export const NOTE_CATEGORIES = ["Personal", "Work", "Ideas", "Tasks"] as const;

export const noteSchema = z.object({
  title: z.string().trim().min(1, "Enter a title.").max(100, "Use 100 characters or fewer."),
  content: z
    .string()
    .trim()
    .min(1, "Enter some note content.")
    .max(10_000, "Use 10,000 characters or fewer."),
  category: z.enum(NOTE_CATEGORIES),
});

export type NoteCategory = (typeof NOTE_CATEGORIES)[number];
export type NoteFormValues = z.infer<typeof noteSchema>;

export type Note = NoteFormValues & {
  id: string;
  createdAt: string;
  updatedAt: string;
};
