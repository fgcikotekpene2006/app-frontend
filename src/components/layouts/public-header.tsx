import React from "react";
import Link from "next/link";

export default function PublicHeader() {
  return (
    <header className="border-line bg-surface flex items-center justify-between border-b px-6 py-4 sm:px-6 lg:px-10">
      <Link href="/" className="text-ink text-xl font-bold">
        <h1>FGC &apos;06 Network</h1>
      </Link>

      <nav className="flex items-center gap-6">
        <Link href="/" className="text-ink-soft hover:text-royal">
          Home
        </Link>
        <Link href="/join" className="text-ink-soft hover:text-royal">
          Join Us
        </Link>
        <Link
          href="/sign-in"
          className="bg-gold text-navy rounded-full px-5 py-2 font-semibold hover:brightness-95"
        >
          Sign In
        </Link>
      </nav>
    </header>
  );
}
