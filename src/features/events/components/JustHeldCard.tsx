export default function JustHeldCard() {
  return (
    <section className="bg-navy rounded-2xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-royal text-xs font-semibold tracking-widest">
          JUST HELD
        </h3>
        <span className="bg-royal/10 text-royal rounded-full px-3 py-1 text-xs">
          Completed
        </span>
      </div>
      <p className="text-ink-soft text-xs">REUNION · LAGOS</p>
      <h2 className="text-ink mt-2 text-lg font-bold">
        FGC Ikot Ekpene Class of 06 Reunion
      </h2>
      <p className="text-ink-soft mt-2 text-sm">
        A wonderful time reconnecting, sharing memories and celebrating our
        journey.
      </p>
      <p className="text-ink-soft mt-3 text-sm">Saturday, 15 November 2026</p>
      <p className="text-ink-soft mt-1 text-sm">Lagos, Nigeria</p>
      <button className="border-line text-navy bg-gold hover:bg-royal/10 mt-4 w-full rounded-full border py-3 text-sm font-semibold transition">
        View photos
      </button>
    </section>
  );
}
