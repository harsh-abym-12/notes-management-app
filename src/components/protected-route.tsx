"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";

const publicPaths = new Set(["/", "/login", "/signup"]);

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isReady, loadError } = useAuth();
  const isPublicPath = publicPaths.has(pathname);

  useEffect(() => {
    if (isReady && !isPublicPath && !user && !loadError) {
      router.replace("/login");
    }
  }, [isReady, isPublicPath, loadError, router, user]);

  if (isPublicPath) {
    return children;
  }

  if (!isReady) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 shadow-sm"
      >
        Checking your demo session…
      </div>
    );
  }

  if (loadError) {
    return (
      <section
        role="alert"
        className="mx-auto max-w-xl rounded-2xl border border-amber-200 bg-white p-6 shadow-sm"
      >
        <h1 className="text-lg font-semibold text-slate-900">
          Could not restore your demo session
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">{loadError}</p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          You can clear this site&apos;s local storage in your browser settings,
          then create a new demo account.
        </p>
        <Link
          href="/login"
          className="mt-4 inline-flex text-sm font-semibold text-indigo-700 hover:text-indigo-800"
        >
          Go to login
        </Link>
      </section>
    );
  }

  if (!user) {
    return (
      <div role="status" className="py-8 text-center text-sm text-slate-600">
        Redirecting to login…
      </div>
    );
  }

  return children;
}
