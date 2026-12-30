import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHeading } from "@/components/page-heading";

type ComingSoonProps = {
  title: string;
  description: string;
  phase: string;
};

export function ComingSoon({ title, description, phase }: ComingSoonProps) {
  return (
    <div className="space-y-8">
      <PageHeading title={title} description={description} />
      <section className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm">
        <p className="text-sm font-semibold text-indigo-700">{phase}</p>
        <h2 className="mt-2 text-xl font-semibold text-slate-900">
          This section is coming in a later phase
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">
          We&apos;re building the application step by step. This destination is
          included now so you can explore the navigation.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to dashboard
        </Link>
      </section>
    </div>
  );
}
