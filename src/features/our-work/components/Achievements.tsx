import { achievements } from "../data/data";

export default function Achievements() {
  return (
    <section className="border-line bg-surface rounded-2xl border p-5">
      <h2 className="text-royal mb-5 text-xs font-semibold tracking-widest">
        NOTABLE ACHIEVEMENTS
      </h2>

      <div className="space-y-5">
        {achievements.map((achievement) => (
          <article
            key={achievement.id}
            className="flex gap-4"
          >
            <span className="text-royal shrink-0 text-sm font-bold">
              {achievement.year}
            </span>

            <div>
              <h3 className="text-ink text-sm font-semibold">
                {achievement.title}
              </h3>

              <p className="text-ink-soft mt-1 text-sm">
                {achievement.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}