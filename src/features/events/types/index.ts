export type AlumniEvent = {
  id: number;
  month: string;
  day: string;
  year: string;
  category: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  going: number;
  maybe: number;
  status: "upcoming" | "past";
};
