import GalleryHeader from "./GalleryHeader";
import GalleryTabs from "./GalleryTabs";
import GalleryFilters from "./GalleryFilters";
import GalleryGrid from "./GalleryGrid";
import GalleryFooter from "./GalleryFooter";

export default function Gallery() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <GalleryHeader />

      <section className="border-line bg-surface mt-8 rounded-2xl border p-5">
        <GalleryTabs />

        <div className="mt-5">
          <GalleryFilters />
        </div>

        <div className="mt-6">
          <GalleryGrid />
        </div>

        <GalleryFooter />
      </section>
    </main>
  );
}