import type { ReactNode } from "react";
import { AuthProvider } from "@/components/auth-provider";
import { Navigation } from "@/components/navigation";
import { ProtectedRoute } from "@/components/protected-route";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-slate-50">
        <Navigation />
        <ProtectedRoute>
          <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </main>
        </ProtectedRoute>
      </div>
    </AuthProvider>
  );
}
