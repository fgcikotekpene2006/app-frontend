export type ApplicationStatus =
  "Pending" | "Under review" | "Approved" | "Rejected";
export type VerificationAnswer = {
  question: string;
  answer: string;
};

export type MembershipApplication = {
  id: number;
  fullName: string;
  email: string;
  classSet: string;
  submittedAt: string;
  status: ApplicationStatus;
  verificationAnswers: VerificationAnswer[];
  voucherUrl: string;
  reviewMessage?: string;
  reviewedBy?: string;
  reviewedAt?: string;
};
