"use client";

import { useAuth } from "@/components/auth-provider";
import { LogoutButton } from "@/components/logout-button";

export function ProfileDetails() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  const initials = user.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-xl font-bold text-indigo-700">
          {initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-lg font-semibold text-slate-900">{user.fullName}</p>
          <p className="mt-1 break-all text-sm text-slate-600">{user.email}</p>
          <p className="mt-3 inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
            Demo account
          </p>
        </div>
        <LogoutButton className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:self-center" />
      </div>
    </section>
  );
}
