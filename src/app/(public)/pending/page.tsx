import Link from "next/link";

export default function PendingPage() {
  return (
    <main className="bg-background flex min-h-screen items-center justify-center p-6">
      <section className="bg-surface border-line w-full max-w-xl rounded-2xl border p-8 shadow-sm">
        <p className="text-royal text-sm font-semibold">
          Membership application
        </p>
        <h1 className="text-ink mt-2 text-3xl font-semibold">
          Your application is being reviewed
        </h1>
        <p className="text-ink-soft mt-3">
          We have received your request to join the Class of 2006 network. A
          member of the secretariat will verify your details before enabling
          member access.
        </p>

        <ol className="mt-8 space-y-5">
          <li className="flex gap-4">
            <span className="bg-ok/10 text-ok flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold">
              1
            </span>
            <div>
              <p className="text-ink font-medium">Application received</p>
              <p className="text-ink-soft mt-1 text-sm">
                Your details are saved for the review process.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="bg-warn/10 text-warn flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold">
              2
            </span>
            <div>
              <p className="text-ink font-medium">Secretariat review</p>
              <p className="text-ink-soft mt-1 text-sm">
                We will contact you if we need any additional information.
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="bg-background text-ink-soft flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold">
              3
            </span>
            <div>
              <p className="text-ink font-medium">Decision sent</p>
              <p className="text-ink-soft mt-1 text-sm">
                You will receive an update when a decision is made.
              </p>
            </div>
          </li>
        </ol>

        <Link
          href="/"
          className="bg-royal mt-8 inline-flex rounded-xl px-5 py-3 text-sm font-semibold text-white"
        >
          Return to homepage
        </Link>
      </section>
    </main>
  );
}
