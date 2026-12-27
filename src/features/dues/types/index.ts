export type PaymentStatus =
  | "Confirmed"
  | "Awaiting confirmation"
  | "Not paid";

export type DueItem = {
  id: number;
  item: string;
  dueDate: string;
  amount: number;
  status: PaymentStatus;
};

export type Payment = {
  id: number;
  date: string;
  purpose: string;
  reference: string;
  amount: number;
  status: PaymentStatus;
};