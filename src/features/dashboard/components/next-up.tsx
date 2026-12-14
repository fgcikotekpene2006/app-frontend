export default function NextUp() {
  return (
    <section className="bg-navy overflow-hidden rounded-2xl p-5 text-white">
      <p className="text-xs font-bold tracking-widest text-white/70 uppercase">
        Next Up
      </p>

      <h2 className="font-heading mt-3 text-2xl font-bold">
        London Chapter Christmas Meet-up
      </h2>

      <p className="mt-2 text-sm text-white/80">
        Saturday, 19 December · Peckham, London
      </p>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="font-heading text-gold text-5xl font-bold">9</span>
        <span className="text-sm font-semibold">days to go</span>
      </div>

      <a
        href="/events"
        className="bg-gold text-navy mt-5 inline-block rounded-full px-5 py-2.5 text-sm font-semibold transition hover:brightness-95"
      >
        View event
      </a>
    </section>
  );
}
