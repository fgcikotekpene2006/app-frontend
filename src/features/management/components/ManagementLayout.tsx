"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ManagementSidebar from "./ManagementSidebar";
import ManagementHeader from "./ManagementHeader";
import ThemeToggle from "@/components/layouts/theme-toggle";
import { useRolePreview } from "@/stores/role-preview";
import { canAccessManagementPath } from "../access";

type ManagementLayoutProps = {
  children: ReactNode;
};

export default function ManagementLayout({ children }: ManagementLayoutProps) {
  const pathname = usePathname();
  const { role } = useRolePreview();
  const canAccess = canAccessManagementPath(role, pathname);

  if (!canAccess) {
    return (
      <main className="bg-background flex min-h-screen items-center justify-center p-6">
        <section className="bg-surface border-line max-w-lg rounded-2xl border p-8 text-center">
          <p className="text-ink-soft text-sm">Management portal</p>
          <h1 className="text-ink mt-2 text-2xl font-semibold">
            This screen is not available for this role
          </h1>
          <p className="text-ink-soft mt-3">
            Switch to an authorized preview role or return to the member
            dashboard.
          </p>
          <Link
            href="/dashboard"
            className="bg-royal mt-6 inline-flex rounded-xl px-5 py-3 text-sm font-semibold text-white"
          >
            Member dashboard
          </Link>
        </section>
      </main>
    );
  }

  return (
    <div className="bg-background flex h-screen overflow-hidden">
      <ManagementSidebar />

      <main className="min-w-0 flex-1 overflow-y-auto p-6">
        <div className="mb-6 flex justify-end">
          <ThemeToggle />
        </div>
        <ManagementHeader />

        <div className="mt-6">{children}</div>
      </main>
    </div>
  );
}
