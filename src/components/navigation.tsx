"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  LayoutDashboard,
  Plus,
  UserRound,
} from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { LogoutButton } from "@/components/logout-button";

const navigationItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Notes", href: "/notes", icon: FileText },
  { label: "Create Note", href: "/notes/new", icon: Plus },
  { label: "Profile", href: "/profile", icon: UserRound },
];

function isActivePath(pathname: string, href: string) {
  if (pathname === href) {
    return true;
  }

  return (
    href === "/notes" &&
    pathname.startsWith("/notes/") &&
    pathname !== "/notes/new"
  );
}

export function Navigation() {
  const pathname = usePathname();
  const { user, isReady } = useAuth();

  if (
    !isReady ||
    !user ||
    pathname === "/" ||
    pathname === "/login" ||
    pathname === "/signup"
  ) {
    return null;
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <Link
          href="/dashboard"
          className="flex w-fit items-center gap-2 text-lg font-bold tracking-tight text-slate-900"
          aria-label="Notes home"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <FileText size={19} aria-hidden="true" />
          </span>
          Notes
        </Link>

        <nav
          aria-label="Main navigation"
          className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 md:mx-0 md:pb-0"
        >
          {navigationItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon size={17} aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
          <LogoutButton className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900" />
        </nav>
      </div>
    </header>
  );
}
