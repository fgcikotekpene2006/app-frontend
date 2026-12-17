export type GalleryItem = {
  id: number;
  title: string;
  subtitle: string;
  category: "event" | "graduation" | "class" | "online";
  year: string;
  classSet: string;
  background: "blue" | "purple" | "yellow";
};