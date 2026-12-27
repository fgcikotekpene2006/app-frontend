"use client";

import { useState } from "react";
import type { ApplicationStatus } from "../types";
import { mockUser } from "@/config/mock-users";

type Props = {
  initialStatus: ApplicationStatus;
  initialMessage?: string;
};

export default function ApplicationDecision({
  initialStatus,
  initialMessage = "",
}: Props) {
  const [status, setStatus] = useState(initialStatus);
  const [message, setMessage] = useState(initialMessage);
  const [reviewedAt, setReviewedAt] = useState("");
  const reviewedBy = mockUser.name;
  const handleDecision = (newStatus: ApplicationStatus, reviewMessage = "") => {
    setStatus(newStatus);
    setReviewedAt(new Date().toLocaleString());
    setMessage(reviewMessage);
  };
  return (
    <section className="border-line bg-surface rounded-xl border p-6">
      <h2 className="text-ink mb-4 text-lg font-semibold">
        Application Decision
      </h2>

      <div className="mb-5 flex items-center gap-2">
        <span className="text-ink-soft text-sm">Current status:</span>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            status === "Approved"
              ? "bg-ok/10 text-ok"
              : status === "Rejected"
                ? "bg-bad/10 text-bad"
                : status === "Under review"
                  ? "bg-royal/10 text-royal"
                  : "bg-warn/10 text-warn"
          }`}
        >
          {status}
        </span>
      </div>
      {status === "Under review" && message && (
        <div className="border-line bg-background mb-5 rounded-lg border p-4">
          <p className="text-ink mb-1 text-sm font-semibold">
            Additional information requested
          </p>

          <p className="text-ink-soft text-sm">{message}</p>
        </div>
      )}

      {(status === "Approved" || status === "Rejected") && reviewedAt && (
        <div className="bg-background mb-5 space-y-2 rounded-lg">
          <p className="text-ink-soft text-sm">
            Reviewed by:{" "}
            <span className="text-ink font-medium">{reviewedBy}</span>
          </p>

          <p className="text-ink-soft text-sm">
            Reviewed at:{" "}
            <span className="text-ink font-medium">{reviewedAt}</span>
          </p>
        </div>
      )}
      {(status === "Pending" || status === "Under review") && (
        <>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => handleDecision("Approved")}
              className="bg-ok rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
            >
              Approve Application
            </button>
            <button
              onClick={() => handleDecision("Rejected")}
              className="bg-bad rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
            >
              Reject Application
            </button>
          </div>

          {status === "Pending" && (
            <div className="mt-5 space-y-3">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Explain what additional information is required..."
                className="border-line bg-background text-ink focus:border-royal w-full rounded-lg border p-3 text-sm outline-none"
                rows={4}
              />

              <button
                disabled={!message.trim()}
                onClick={() => handleDecision("Under review")}
                className="bg-royal rounded-lg px-5 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Send Request
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
