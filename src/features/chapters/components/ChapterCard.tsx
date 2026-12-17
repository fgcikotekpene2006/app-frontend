import { Chapter } from "../types";

type ChapterCardProps = {
  chapter: Chapter;
};

export default function ChapterCard({ chapter }: ChapterCardProps) {
  return (
    <article className="border-line bg-surface rounded-2xl border p-5">
      <div className="mb-3">
        {chapter.status === "home" ? (
          <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-blue-950">
            Headquarters
          </span>
        ) : (
          <span className="text-ink-soft rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
            Active
          </span>
        )}
      </div>

      <h3 className="text-ink text-xl font-bold">{chapter.name}</h3>

      <p className="text-ink-soft mt-1 text-sm">
        {chapter.location} · {chapter.members} members
      </p>

      <p className="text-ink-soft mt-2 text-sm leading-relaxed">
        {chapter.description}
      </p>

      <div className="mt-4 flex gap-2">
        <button className="border-line text-ink rounded-full border px-4 py-2 text-sm font-semibold hover:border-royal">
          Members
        </button>

        {chapter.status !== "home" && (
          <button className="bg-royal rounded-full px-4 py-2 text-sm font-semibold text-white hover:opacity-90">
            Join
          </button>
        )}
      </div>
    </article>
  );
}