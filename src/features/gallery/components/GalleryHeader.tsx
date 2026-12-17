export default function GalleryHeader() {
  return (
    <header className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        <p className="text-royal text-xs font-semibold tracking-widest">
          OUR MEMORIES
        </p>

        <h1 className="text-ink mt-3 text-4xl font-bold">
          The gallery.
        </h1>

        <p className="text-ink-soft mt-3 max-w-2xl text-sm leading-relaxed">
          A collection of moments, friendships and memories from our
          time at FGC Ikot Ekpene and beyond.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button className="border-line text-ink rounded-full border px-5 py-3 text-sm font-semibold hover:border-royal">
          Share a memory
        </button>

        <button className="bg-royal rounded-full px-5 py-3 text-sm font-semibold text-white hover:opacity-90">
          Upload photos
        </button>
      </div>
    </header>
  );
}