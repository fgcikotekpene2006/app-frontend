import React from "react";
import Link from "next/link";
import ThemeToggle from "./theme-toggle";
import DashboardRoleSwitcher from "@/features/dashboard/components/dashboard-role-switcher";

export default function PublicHeader() {
  return (
    <header className="border-line bg-surface flex flex-wrap items-center justify-between gap-4 border-b px-6 py-4 sm:px-6 lg:px-10">
      <Link href="/" className="text-ink text-xl font-bold">
        <h1>FGC &apos;06 Network</h1>
      </Link>

      <nav className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:gap-6">
        <Link href="/" className="text-royal">
          Home
        </Link>
        <Link href="/join" className="text-royal">
          Join Us
        </Link>
        <DashboardRoleSwitcher />
        <ThemeToggle />
        <Link
          href="/sign-in"
          className="bg-gold text-navy rounded-full px-3 py-2 font-semibold hover:brightness-95 sm:px-5"
        >
          Sign In
        </Link>
      </nav>
    </header>
  );
}
