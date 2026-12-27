import type { ApplicationStatus as Status } from "../types";

const statusStyles: Record<Status, string> = {
  Pending: "bg-warn/10 text-warn",
  "Under review": "bg-royal/10 text-royal",
  Approved: "bg-ok/10 text-ok",
  Rejected: "bg-bad/10 text-bad",
};

export default function ApplicationStatus({ status }: { status: Status }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}>
      {status}
    </span>
  );
}