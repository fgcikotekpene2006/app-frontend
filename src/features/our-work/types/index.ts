export type Executive = {
  id: number;
  name: string;
  position: string;
  initials: string;
};

export type PastExecutive = {
  id: number;
  period: string;
  name: string;
  position: string;
  contribution: string;
};

export type Project = {
  id: number;
  title: string;
  description: string;
  status: "Ongoing" | "Done";
  progress: number;
};

export type Achievement = {
  id: number;
  year: string;
  title: string;
  description: string;
};

export type FuturePlan = {
  id: number;
  status: string;
  title: string;
  description: string;
};