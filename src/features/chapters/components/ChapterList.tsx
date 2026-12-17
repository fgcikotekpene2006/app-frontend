import { chapters } from "../data/data";
import ChapterCard from "./ChapterCard";

export default function ChapterList() {
  return (
    <section className="border-line bg-surface rounded-2xl border p-5">
      <h2 className="text-royal mb-4 text-xs font-semibold tracking-widest">
        ALL CHAPTERS
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {chapters.map((chapter) => (
          <ChapterCard key={chapter.id} chapter={chapter} />
        ))}
      </div>
    </section>
  );
}