import type { ReactNode } from "react";
import PublicHeader from "@/components/layouts/public-header";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header>
        <PublicHeader />
      </header>

      <main className="flex-1 mb-6">{children}</main>

      <footer className="border-line bg-surface border-t px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-ink font-semibold">FGC &apos;06 Network</p>

          <p className="text-muted text-sm">
            © 2026 FGC Ikot Ekpene &apos;06 Network. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
