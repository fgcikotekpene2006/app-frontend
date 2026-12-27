import { futurePlans } from "../data/data";

export default function FuturePlans() {
  return (
    <section className="border-line bg-surface rounded-2xl border p-5">
      <h2 className="text-royal mb-5 text-xs font-semibold tracking-widest">
        FUTURE PLANS
      </h2>

      <div className="space-y-5">
        {futurePlans.map((plan) => (
          <article key={plan.id}>
            <span className="bg-yellow-500/10 text-yellow-600 rounded-full px-3 py-1 text-xs font-semibold">
              {plan.status}
            </span>

            <h3 className="text-ink mt-3 text-sm font-semibold">
              {plan.title}
            </h3>

            <p className="text-ink-soft mt-1 text-sm">
              {plan.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}