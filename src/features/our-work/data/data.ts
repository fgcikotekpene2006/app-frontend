import {
  Executive,
  PastExecutive,
  Project,
  Achievement,
  FuturePlan,
} from "../types";

export const currentExecutives: Executive[] = [
  { id: 1, name: "Adaeze Okafor", position: "President", initials: "AO" },
  { id: 2, name: "Eyo Henshaw", position: "Secretary", initials: "EH" },
  { id: 3, name: "Agbor Ojong", position: "Treasurer", initials: "AO" },
  {
    id: 4,
    name: "Aisha Bello",
    position: "Financial Secretary",
    initials: "AB",
  },
  { id: 5, name: "Mfoniso Ekpenyong", position: "Welfare", initials: "ME" },
  { id: 6, name: "Oluwaseun Adeyemi", position: "Publicity", initials: "OA" },
];

export const pastExecutives: PastExecutive[] = [
  {
    id: 1,
    period: "2021 – 25",
    name: "Chukwuemeka Nwosu",
    position: "President",
    contribution: "Set up arm representatives and the welfare fund.",
  },
  {
    id: 2,
    period: "2016 – 21",
    name: "Ngozi Anyanwu",
    position: "President",
    contribution: "Organised the 10th anniversary reunion.",
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "JSS1 classroom block refurbishment",
    description: "₦6.2m of ₦10m raised",
    status: "Ongoing",
    progress: 62,
  },
  {
    id: 2,
    title: "Mentorship for SS3 students",
    description: "24 alumni mentoring 40 students",
    status: "Ongoing",
    progress: 45,
  },
  {
    id: 3,
    title: "FGC Ikot Ekpene '06 web platform",
    description: "First release in build",
    status: "Ongoing",
    progress: 30,
  },
  {
    id: 4,
    title: "Book drive for the school library",
    description: "640 books delivered, Aug 2026",
    status: "Done",
    progress: 100,
  },
  {
    id: 5,
    title: "Welfare fund",
    description: "Supporting classmates in hardship since 2016",
    status: "Done",
    progress: 100,
  },
];

export const achievements: Achievement[] = [
  {
    id: 1,
    year: "2026",
    title: "20th Anniversary Reunion",
    description: "112 classmates home for four days",
  },
  {
    id: 2,
    year: "2026",
    title: "640 books to the library",
    description: "Largest single donation to the school this decade",
  },
  {
    id: 3,
    year: "2016",
    title: "10th reunion on campus",
    description: "Started the welfare fund",
  },
  {
    id: 4,
    year: "2006",
    title: "Graduated",
    description: "186 students wrote SSCE",
  },
];

export const futurePlans: FuturePlan[] = [
  {
    id: 1,
    status: "Planned",
    title: "Alumni mentorship programme",
    description: "Pairing members with younger alumni",
  },
  {
    id: 2,
    status: "Planned",
    title: "Job and opportunity board",
    description: "Openings, internships and scholarships",
  },
  {
    id: 3,
    status: "Planned",
    title: "Scholarship for SS3 students",
    description: "Two awards a year from 2027",
  },
];
