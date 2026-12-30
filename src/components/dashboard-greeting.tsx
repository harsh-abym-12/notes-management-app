"use client";

import { useAuth } from "@/components/auth-provider";

export function DashboardGreeting() {
  const { user } = useAuth();
  const firstName = user?.fullName.trim().split(/\s+/)[0] ?? "there";

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Welcome, {firstName}.
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
        A calm place to collect ideas, reminders, and everything you want to
        remember.
      </p>
    </div>
  );
}
