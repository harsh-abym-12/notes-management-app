"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useAuth } from "@/components/auth-provider";

type LogoutButtonProps = {
  className?: string;
};

export function LogoutButton({ className }: LogoutButtonProps) {
  const router = useRouter();
  const { logOut } = useAuth();
  const [error, setError] = useState<string | null>(null);

  function handleLogout() {
    setError(null);

    try {
      logOut();
      router.replace("/login");
    } catch (logoutError) {
      setError(
        logoutError instanceof Error
          ? logoutError.message
          : "Unable to log out. Please try again.",
      );
    }
  }

  return (
    <div className="flex flex-col items-start">
      <button
        type="button"
        onClick={handleLogout}
        className={
          className ??
          "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
        }
      >
        <LogOut size={17} aria-hidden="true" />
        Log out
      </button>
      {error && (
        <p role="alert" className="mt-1 max-w-48 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
