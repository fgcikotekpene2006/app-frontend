import { GalleryItem } from "../types";

type GalleryCardProps = {
  item: GalleryItem;
};

export default function GalleryCard({ item }: GalleryCardProps) {
  const backgroundStyles = {
    blue: "bg-blue-950 text-white",
    purple: "bg-indigo-400 text-white",
    yellow: "bg-yellow-400 text-blue-950",
  };

  return (
    <article
      className={`relative flex h-48 flex-col justify-between overflow-hidden rounded-xl p-3 ${
        backgroundStyles[item.background]
      }`}
    >
      <div className="flex flex-1 items-center justify-center">
        <h2 className="text-4xl font-bold">{item.title}</h2>
      </div>

      <div>
        <h3 className="text-sm font-semibold">{item.subtitle}</h3>
        <p className="text-xs opacity-80">
          {item.year} · {item.classSet}
        </p>
      </div>
    </article>
  );
}
