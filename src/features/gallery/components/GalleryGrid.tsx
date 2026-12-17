import { galleryItems } from "../data/data";
import GalleryCard from "./GalleryCard";

export default function GalleryGrid() {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
      {galleryItems.map((item) => (
        <GalleryCard key={item.id} item={item} />
      ))}
    </div>
  );
}