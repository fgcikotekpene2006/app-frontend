import { pastExecutives } from "../data/data";

export default function PastExecutives() {
  return (
    <section className="border-line bg-surface overflow-hidden rounded-2xl border">
      <div className="border-line border-b p-5">
        <h2 className="text-royal text-xs font-semibold tracking-widest">
          EXECUTIVES, PAST
        </h2>
      </div>

      <div>
        {pastExecutives.map((executive) => (
          <div
            key={executive.id}
            className="border-line flex flex-col gap-2 border-b p-5 last:border-0 sm:flex-row sm:gap-8"
          >
            <p className="text-royal shrink-0 text-sm font-semibold">
              {executive.period}
            </p>

            <div>
              <h3 className="text-ink text-sm font-semibold">
                {executive.name}, {executive.position}
              </h3>

              <p className="text-ink-soft mt-1 text-sm">
                {executive.contribution}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}