import { MembershipApplication } from "../types";

export const applications: MembershipApplication[] = [
  {
    id: 1,
    fullName: "John Okon",
    email: "john.okon@example.com",
    classSet: "2006",
    submittedAt: "20 Dec 2026",
    status: "Pending",
    reviewMessage: "",
    reviewedBy: "",
    reviewedAt: "",
    verificationAnswers: [
      {
        question: "What year did you graduate?",
        answer: "2006",
      },
      {
        question: "What was your class or house?",
        answer: "Unity House",
      },
      {
        question: "What is your relationship with FGC Ikot Ekpene?",
        answer: "I am an alumnus of the 2006 set.",
      },
    ],
    voucherUrl: "/documents/john-okon-voucher.pdf",
  },
  {
    id: 2,
    fullName: "Mary James",
    email: "mary.james@example.com",
    classSet: "2006",
    submittedAt: "19 Dec 2026",
    status: "Pending",
    reviewMessage: "",
    reviewedBy: "",
    reviewedAt: "",
    verificationAnswers: [
      { question: "What year did you graduate?", answer: "2006" },
      { question: "What was your class or house?", answer: "Unity House" },
    ],
    voucherUrl: "/documents/mary-james-voucher.pdf",
  },
  {
    id: 3,
    fullName: "David Essien",
    email: "david.essien@example.com",
    classSet: "2006",
    submittedAt: "18 Dec 2026",
    status: "Under review",
    reviewMessage: "",
    reviewedBy: "",
    reviewedAt: "",
    verificationAnswers: [
      { question: "What year did you graduate?", answer: "2006" },
      { question: "What was your class or house?", answer: "Unity House" },
    ],
    voucherUrl: "/documents/david-essien-voucher.pdf",
  },
  {
    id: 4,
    fullName: "Grace Udoh",
    email: "grace.udoh@example.com",
    classSet: "2006",
    submittedAt: "17 Dec 2026",
    status: "Approved",
    reviewMessage: "",
    reviewedBy: "",
    reviewedAt: "",
    verificationAnswers: [
      { question: "What year did you graduate?", answer: "2006" },
      { question: "What was your class or house?", answer: "Gongola House" },
    ],
    voucherUrl: "/documents/grace-udoh-voucher.pdf",
  },
];
