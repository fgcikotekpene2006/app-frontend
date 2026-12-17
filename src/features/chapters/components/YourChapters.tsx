export default function YourChapters() {
  return (
    <section className="border-line bg-surface rounded-2xl border p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-royal text-xs font-semibold tracking-widest">
          YOUR CHAPTERS
        </h2>

        <button className="text-royal text-sm font-semibold hover:underline">
          Edit
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-blue-950">
          Akwa Ibom · home
        </span>
      </div>
    </section>
  );
}