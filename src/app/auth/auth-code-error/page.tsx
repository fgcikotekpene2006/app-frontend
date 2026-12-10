import Link from "next/link";

export default function AuthCodeError() {
  return (
    <div className="flex flex-1 items-center justify-center px-4">
      <div className="border-line bg-surface mx-auto my-6 flex w-full max-w-md flex-col items-center gap-5 rounded-2xl border p-6 text-center shadow-lg sm:p-8">
        <h1 className="font-heading text-ink text-3xl font-bold">
          Password reset link expired
        </h1>
        <p className="text-ink-soft text-sm">Link may be invalid or expired</p>
        <Link
          href="/reset"
          className="bg-gold text-navy w-full rounded-full px-6 py-3 font-semibold transition hover:brightness-95"
        >
          Request a new reset link
        </Link>
      </div>
    </div>
  );
}
