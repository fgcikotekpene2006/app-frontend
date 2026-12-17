export type Chapter = {
  id: number;
  name: string;
  location: string;
  members: number;
  description: string;
  status: "home" | "active";
};