export default function ChapterSidebar() {
  return (
    <aside className="space-y-6">
      {/* Chapter highlight */}
      <section className="border-line bg-surface rounded-2xl border p-5">
        <p className="text-royal text-xs font-semibold tracking-widest">
          CHAPTER SPOTLIGHT
        </p>

        <h3 className="text-ink mt-3 text-lg font-bold">Lagos Chapter</h3>

        <p className="text-ink-soft mt-2 text-sm leading-relaxed">
          Connecting classmates across Lagos and Ogun. Building friendships and
          keeping our community active.
        </p>
      </section>

      <section className="border-line bg-surface rounded-2xl border p-5">
        <p className="text-royal text-xs font-semibold tracking-widest">
          COMMUNITY UPDATE
        </p>

        <h3 className="text-ink mt-3 text-lg font-bold">Stay connected</h3>

        <p className="text-ink-soft mt-2 text-sm">
          Keep your chapter information up to date so classmates can find you.
        </p>
      </section>

      <section className="bg-navy rounded-2xl p-5 text-white">
        <p className="text-xs font-semibold tracking-widest text-white/70">
          GROW OUR NETWORK
        </p>

        <h3 className="mt-3 text-xl font-bold">Start a chapter.</h3>

        <p className="mt-2 text-sm leading-relaxed text-white/80">
          Don't see your city? Help bring classmates together by starting a
          local chapter.
        </p>

        <button className="text-navy bg-gold mt-4 w-full rounded-full px-4 py-3 text-sm font-semibold hover:bg-white/90">
          Contact the admins
        </button>
      </section>
    </aside>
  );
}
