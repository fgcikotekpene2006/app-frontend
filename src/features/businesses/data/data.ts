import { Business } from "../types";

export const businesses: Business[] = [
  {
    id: 1,
    name: "Adeyemi Labs",
    category: "Technology",
    owner: "Oluwaseun Adeyemi",
    services: "Websites · mobile apps · IT training",
    description:
      "Software for small businesses, plus weekend coding classes in Lagos.",
    testimonial:
      "Built our clinic's booking system in three weeks. — Dr C. Nwosu",
    contact: "hello@adeyemilabs.example",
  },
  {
    id: 2,
    name: "Ehigiator Design Studio",
    category: "Construction & Design",
    owner: "Osaretin Ehigiator",
    services: "Architecture · approvals · supervision",
    description: "Residential and school architecture across the South-South.",
    testimonial: "Drew the plans for the JSS1 block refurbishment pro bono.",
    contact: "studio@ehigiator.example",
  },
  {
    id: 3,
    name: "Ekpenyong Pharmacy",
    category: "Health",
    owner: "Mfoniso Ekpenyong",
    services: "Pharmacy · home delivery",
    description: "Community pharmacy with home delivery across Uyo.",
    contact: "",
  },
];
