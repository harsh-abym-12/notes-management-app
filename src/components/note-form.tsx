"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { AuthField, authInputClassName } from "@/components/auth-ui";
import { NOTE_CATEGORIES, noteSchema, type NoteFormValues } from "@/lib/notes";

type NoteFormProps = {
  initialValues?: NoteFormValues;
  submitLabel: string;
  onSave: (values: NoteFormValues) => void | Promise<void>;
};

export function NoteForm({
  initialValues,
  submitLabel,
  onSave,
}: NoteFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<NoteFormValues>({
    resolver: zodResolver(noteSchema),
    defaultValues: initialValues ?? {
      title: "",
      content: "",
      category: NOTE_CATEGORIES[0],
    },
  });

  const submitForm = handleSubmit(async (values) => {
    clearErrors("root");

    try {
      await onSave(values);
    } catch (error) {
      setError("root.server", {
        type: "server",
        message:
          error instanceof Error
            ? error.message
            : "Unable to save this note. Please try again.",
      });
    }
  });

  return (
    <form
      onSubmit={submitForm}
      noValidate
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      {errors.root?.server?.message && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {errors.root.server.message}
        </p>
      )}
      <AuthField id="title" label="Title" error={errors.title?.message}>
        <input
          {...register("title")}
          id="title"
          maxLength={100}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? "title-error" : undefined}
          className={authInputClassName}
        />
      </AuthField>
      <AuthField
        id="content"
        label="Content"
        error={errors.content?.message}
      >
        <textarea
          {...register("content")}
          id="content"
          rows={9}
          maxLength={10_000}
          aria-invalid={Boolean(errors.content)}
          aria-describedby={errors.content ? "content-error" : undefined}
          className={`${authInputClassName} resize-y`}
        />
      </AuthField>
      <AuthField
        id="category"
        label="Category"
        error={errors.category?.message}
      >
        <select
          {...register("category")}
          id="category"
          aria-invalid={Boolean(errors.category)}
          aria-describedby={errors.category ? "category-error" : undefined}
          className={authInputClassName}
        >
          {NOTE_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </AuthField>
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
        <Link
          href="/notes"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
