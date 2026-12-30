import Link from "next/link";
import { Plus } from "lucide-react";
import { DashboardGreeting } from "@/components/dashboard-greeting";
import { DashboardOverview } from "@/components/dashboard-overview";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <DashboardGreeting />
        <Link
          href="/notes/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
        >
          <Plus size={17} aria-hidden="true" />
          Create a note
        </Link>
      </div>

      <DashboardOverview />
    </div>
  );
}
