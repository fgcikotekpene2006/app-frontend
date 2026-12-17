import { Business } from "../types";

type BusinessCardProps = {
  business: Business;
};

export default function BusinessCard({ business }: BusinessCardProps) {
  return (
    <article className="border-line bg-surface flex flex-col overflow-hidden rounded-2xl border">
      <div className="grid h-32 grid-cols-[2fr_1fr] overflow-hidden">
        <div className="bg-indigo-800" />
        <div className="grid grid-rows-2">
          <div className="bg-indigo-400" />
          <div className="bg-yellow-300" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-royal text-xs font-semibold tracking-widest uppercase">
          {business.category}
        </p>

        <h2 className="text-ink mt-1 text-lg font-bold">{business.name}</h2>

        <p className="text-ink-soft mt-1 text-sm">
          {business.owner} · {business.services}
        </p>

        <p className="text-ink mt-3 text-sm leading-relaxed">
          {business.description}
        </p>

        {business.testimonial && (
          <blockquote className="bg-royal/10 text-ink-soft mt-3 rounded-xl p-3 text-sm italic">
            {business.testimonial}
          </blockquote>
        )}

        {business.contact ? (
          <p className="text-ink-soft mt-3 text-sm">{business.contact}</p>
        ) : (
          <p className="text-ink-soft mt-3 text-sm">Shown to members</p>
        )}

        <div className="mt-auto pt-4">
          <button className="border-line text-ink hover:border-royal rounded-full border px-4 py-2 text-sm font-semibold transition">
            Report
          </button>
        </div>
      </div>
    </article>
  );
}
