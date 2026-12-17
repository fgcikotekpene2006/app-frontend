export default function NextUpCard() {
  return (
    <section className="border-line bg-surface rounded-2xl border p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-royal text-xs font-semibold tracking-widest">
          NEXT UP
        </h3>
        <span className="bg-royal/10 text-royal rounded-full px-3 py-1 text-xs">
          Upcoming
        </span>
      </div>
      <p className="text-ink-soft text-xs">CHAPTER · LONDON</p>
      <h2 className="text-ink mt-2 text-lg font-bold">
        London Chapter Christmas Meet-up
      </h2>
      <p className="text-ink-soft mt-2 text-sm">
        Saturday, 19 December 2026 · 18:00
      </p>
      <p className="text-ink-soft mt-1 text-sm">Peckham, London</p>
      <div className="bg-royal/10 mt-4 rounded-xl p-4">
        <p className="text-royal text-xs font-semibold">EVENT COUNTDOWN</p>
        <p className="text-ink mt-1 text-2xl font-bold">4 days</p>
      </div>
      <button className="bg-gold text-navy mt-4 w-full rounded-full py-3 text-sm font-semibold hover:opacity-90">
        View event
      </button>
    </section>
  );
}
