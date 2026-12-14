export default function JustHeld() {
  return (
    <section className="bg-navy overflow-hidden rounded-2xl p-5 text-white">
      <p className="text-gold text-xs font-bold tracking-widest uppercase">
        Just Held
      </p>

      <h2 className="font-heading mt-3 text-2xl font-bold">
        20 years since we left
      </h2>

      <p className="mt-2 text-sm leading-6 text-white/80">
        Classmates came home for the reunion. Add your pictures to help preserve
        our memories.
      </p>

      <a
        href="/gallery"
        className="bg-gold text-navy mt-5 inline-block rounded-full px-5 py-2.5 text-sm font-semibold transition hover:brightness-95"
      >
        View reunion gallery
      </a>
    </section>
  );
}
