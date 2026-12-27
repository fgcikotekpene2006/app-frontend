import { DueItem, Payment } from "../types";

export const dues: DueItem[] = [
  {
    id: 1,
    item: "Annual dues 2026",
    dueDate: "31 Mar 2026",
    amount: 20000,
    status: "Confirmed",
  },
  {
    id: 2,
    item: "20th anniversary levy",
    dueDate: "31 Oct 2026",
    amount: 50000,
    status: "Awaiting confirmation",
  },
  {
    id: 3,
    item: "JSS1 block project",
    dueDate: "31 Dec 2026",
    amount: 25000,
    status: "Not paid",
  },
];

export const payments: Payment[] = [
  {
    id: 1,
    date: "12 Feb 2026",
    purpose: "Annual dues 2026",
    reference: "TRF-26-0412",
    amount: 20000,
    status: "Confirmed",
  },
  {
    id: 2,
    date: "2 Oct 2026",
    purpose: "20th anniversary levy",
    reference: "TRF-26-0950",
    amount: 50000,
    status: "Awaiting confirmation",
  },
  {
    id: 3,
    date: "3 Mar 2025",
    purpose: "Annual dues 2025",
    reference: "TRF-25-0188",
    amount: 15000,
    status: "Confirmed",
  },
];