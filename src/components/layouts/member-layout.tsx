import type { ReactNode } from "react";
import SideBar from "./member-sidebar";
import ThemeToggle from "./theme-toggle";

export default function MemberLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <SideBar />

      <main className="bg-background flex-1 p-6">
        <div className="mb-6 flex justify-end">
          <ThemeToggle />
        </div>

        {children}
      </main>
    </div>
  );
}
