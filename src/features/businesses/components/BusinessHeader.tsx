export default function BusinessHeader() {
  return (
    <header className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        <p className="text-royal text-xs font-semibold tracking-widest">
          ALUMNI-OWNED BUSINESSES
        </p>

        <h1 className="text-ink mt-3 text-4xl font-bold">Built by our own.</h1>

        <p className="text-ink-soft mt-3 max-w-2xl text-sm leading-relaxed">
          Discover businesses founded and run by members of our FGC Ikot Ekpene
          '06 community. Support one another and grow together.
        </p>
      </div>

      <button className="bg-gold text-navy w-fit rounded-full px-5 py-3 text-sm font-semibold transition hover:opacity-90">
        + Submit my business
      </button>
    </header>
  );
}
