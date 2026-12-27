import { currentExecutives } from "../data/data";

export default function CurrentExecutives() {
  const avatarColors = [
    "bg-indigo-400 text-white",
    "bg-blue-950 text-white",
    "bg-yellow-400 text-blue-950",
  ];

  return (
    <section className="border-line bg-surface overflow-hidden rounded-2xl border">
      <div className="border-line flex items-center justify-between border-b p-5">
        <h2 className="text-royal text-xs font-semibold tracking-widest">
          EXECUTIVES, PRESENT
        </h2>
        <span className="text-ink-soft text-xs">2025 – 2027</span>
      </div>
      <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {currentExecutives.map((executive, index) => (
          <div key={executive.id} className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                avatarColors[index % avatarColors.length]
              }`}
            >
              {executive.initials}
            </div>
            <div className="min-w-0">
              <h3 className="text-ink truncate text-sm font-semibold">
                {executive.name}
              </h3>
              <p className="text-ink-soft mt-1 text-xs">{executive.position}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
