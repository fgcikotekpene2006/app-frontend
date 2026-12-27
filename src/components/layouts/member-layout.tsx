"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import SideBar from "./member-sidebar";
import ThemeToggle from "./theme-toggle";
import DashboardRoleSwitcher from "@/features/dashboard/components/dashboard-role-switcher";
import { useRolePreview } from "@/stores/role-preview";

function MemberLayoutControls() {
  return (
    <div className="mb-6 flex items-center justify-end gap-3">
      <span className="text-ink-soft hidden text-sm sm:block">Preview role</span>
      <DashboardRoleSwitcher />
      <ThemeToggle />
    </div>
  );
}

export default function MemberLayout({ children }: { children: ReactNode }) {
  const { role } = useRolePreview();
  const canUseMemberArea = [
    "member",
    "admin",
    "finance_admin",
    "super_admin",
  ].includes(role);

  if (!canUseMemberArea) {
    return (
      <div className="bg-background min-h-screen p-6">
        <MemberLayoutControls />
        <main className="flex min-h-[calc(100vh-7rem)] items-center justify-center">
          <section className="bg-surface border-line max-w-lg rounded-2xl border p-8 text-center">
            <p className="text-ink-soft text-sm">
              {role === "pending"
                ? "Membership application"
                : "Role preview"}
            </p>
            <h1 className="text-ink mt-2 text-2xl font-semibold">
              {role === "pending"
                ? "Your application is still under review"
                : "Sign in to continue"}
            </h1>
            <p className="text-ink-soft mt-3">
              {role === "pending"
                ? "Member tools will be available after your application is approved."
                : "This area is for verified members of the network."}
            </p>
            <Link
              href={role === "pending" ? "/pending" : "/sign-in"}
              className="bg-royal mt-6 inline-flex rounded-xl px-5 py-3 text-sm font-semibold text-white"
            >
              {role === "pending" ? "View application status" : "Go to sign in"}
            </Link>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <SideBar />

      <main className="bg-background min-w-0 flex-1 overflow-y-auto p-6">
        <MemberLayoutControls />

        {children}
      </main>
    </div>
  );
}
