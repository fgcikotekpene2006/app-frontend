"use client";

import { useState } from "react";
import Link from "next/link";
import { useRolePreview } from "@/stores/role-preview";
import { canAccessAdminScreen } from "../access";

type AdminTab = "registrations" | "listings" | "reports" | "audit";
type RegistrationStatus = "Pending" | "Approved" | "Rejected" | "Under review";

const registrations = [
  {
    id: 1,
    initials: "TB",
    name: "Tonye Briggs",
    email: "tonye.briggs@example.com",
    summary: "Class of 2006 · SS3 D · Science · Port Harcourt · Today",
    answers: [
      "Principal answer: Mrs Udoh (first name escapes me)",
      "SS3 teacher: Mr Akpan, Chemistry",
      "House: Blue house",
    ],
    vouchedBy: "Tamarapreye Ebiware",
  },
  {
    id: 2,
    initials: "BO",
    name: "Babatunde Oyelaran",
    email: "tunde.oyelaran@example.com",
    summary: "Class of 2006 · SS3 F · Commercial · Lagos · Yesterday",
    answers: [
      "Principal answer: Can’t remember",
      "SS3 teacher: Form master: Mr Effiong",
      "House: Yellow house",
    ],
  },
  {
    id: 3,
    initials: "CO",
    name: "Chiamaka Obi",
    email: "chiamaka.obi@example.com",
    summary: "Class of 2006 · SS3 C · Arts · Toronto · 2 days ago",
    answers: [
      "Principal answer: Mr Essien",
      "SS3 teacher: Mrs Edem, Literature",
      "House: Green house",
    ],
    vouchedBy: "Ngozi Anyanwu",
  },
];

const tabs: { id: AdminTab; label: string }[] = [
  { id: "registrations", label: "Registrations (3)" },
  { id: "listings", label: "Business listings" },
  { id: "reports", label: "Reported (1)" },
  { id: "audit", label: "Audit log" },
];

const businesses = [
  {
    name: "Adeyemi Labs",
    owner: "Oluwaseun Adeyemi",
    description: "Software for small businesses and weekend coding classes.",
    status: "Awaiting review",
  },
  {
    name: "Ehigiator Design Studio",
    owner: "Osaretin Ehigiator",
    description: "Residential and school architecture across the South-South.",
    status: "Published",
  },
  {
    name: "Funmi Couture",
    owner: "Funmilayo Ogunleye",
    description: "Native and corporate wear, including reunion aso-ebi.",
    status: "Published",
  },
];

const reports = [
  {
    item: "Community post · opportunity",
    reason: "Possible spam",
    reported: "Today",
  },
];

const auditEntries = [
  {
    action: "Application moved to review",
    actor: "Administrator",
    time: "Today · 10:14",
  },
  {
    action: "Business listing approved",
    actor: "Administrator",
    time: "Yesterday · 16:42",
  },
];

export default function ManagementOverview() {
  const { role } = useRolePreview();
  const [activeTab, setActiveTab] = useState<AdminTab>("registrations");
  const [statuses, setStatuses] = useState<Record<number, RegistrationStatus>>(
    {},
  );
  const [requestingId, setRequestingId] = useState<number | null>(null);
  const [requestText, setRequestText] = useState("");
  const pendingCount = registrations.filter(
    (registration) => (statuses[registration.id] ?? "Pending") === "Pending",
  ).length;

  if (!canAccessAdminScreen(role)) {
    return (
      <section className="border-line bg-surface rounded-2xl border p-6">
        <h1 className="text-ink text-xl font-semibold">
          Admin access required
        </h1>
        <p className="text-ink-soft mt-2 text-sm">
          This screen is available to administrators only.
        </p>
        <Link
          href="/dashboard"
          className="text-royal mt-4 inline-block text-sm font-semibold hover:underline"
        >
          Return to dashboard
        </Link>
      </section>
    );
  }

  function decide(id: number, status: RegistrationStatus) {
    setStatuses((current) => ({ ...current, [id]: status }));
    setRequestingId(null);
    setRequestText("");
  }

  return (
    <section className="space-y-6">
      <header>
        <p className="text-ink-soft text-sm">Admin and roles</p>
        <h1 className="font-heading text-ink mt-1 text-3xl font-bold">
          Keep the network in good order.
        </h1>
        <p className="text-ink-soft mt-2">
          Administrator · you only see the tools your role allows.
        </p>
      </header>

      <section className="border-line bg-surface overflow-hidden rounded-2xl border">
        <div
          role="tablist"
          aria-label="Admin sections"
          className="border-line flex overflow-x-auto border-b"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 border-b-2 px-4 py-4 text-sm font-semibold transition ${
                activeTab === tab.id
                  ? "border-royal text-ink"
                  : "text-ink-soft border-transparent"
              }`}
            >
              {tab.id === "registrations"
                ? `Registrations (${pendingCount})`
                : tab.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="space-y-4 p-5">
          {activeTab === "registrations" &&
            registrations.map((registration) => {
              const status = statuses[registration.id] ?? "Pending";

              return (
                <article
                  key={registration.id}
                  className="border-line flex flex-col gap-4 rounded-xl border p-4 sm:flex-row"
                >
                  <div className="bg-royal/10 text-royal flex size-11 shrink-0 items-center justify-center rounded-full font-semibold">
                    {registration.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="text-ink font-semibold">
                          {registration.name}
                        </h2>
                        <p className="text-ink-soft mt-1 text-sm">
                          {registration.email} · claims {registration.summary}
                        </p>
                      </div>
                      {status !== "Pending" && (
                        <span className="bg-background text-ink-soft rounded-full px-3 py-1 text-xs font-medium">
                          {status}
                        </span>
                      )}
                    </div>

                    <ul className="text-ink-soft mt-3 space-y-1 text-sm">
                      {registration.answers.map((answer) => (
                        <li key={answer}>{answer}</li>
                      ))}
                      {registration.vouchedBy && (
                        <li>Vouched by: {registration.vouchedBy}</li>
                      )}
                    </ul>

                    {status === "Pending" ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => decide(registration.id, "Approved")}
                          className="bg-ok rounded-lg px-4 py-2 text-sm font-semibold text-white"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => decide(registration.id, "Rejected")}
                          className="bg-bad rounded-lg px-4 py-2 text-sm font-semibold text-white"
                        >
                          Reject
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setRequestingId(registration.id);
                            setRequestText("");
                          }}
                          className="border-line text-ink rounded-lg border px-4 py-2 text-sm font-semibold"
                        >
                          Ask for more
                        </button>
                      </div>
                    ) : null}

                    {requestingId === registration.id && (
                      <div className="mt-4 space-y-2">
                        <label
                          htmlFor={`request-${registration.id}`}
                          className="text-ink text-sm font-medium"
                        >
                          What information is needed?
                        </label>
                        <textarea
                          id={`request-${registration.id}`}
                          value={requestText}
                          onChange={(event) =>
                            setRequestText(event.target.value)
                          }
                          rows={2}
                          className="border-line bg-background text-ink w-full rounded-lg border p-3 text-sm"
                        />
                        <button
                          type="button"
                          disabled={!requestText.trim()}
                          onClick={() =>
                            decide(registration.id, "Under review")
                          }
                          className="bg-royal rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Send request
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}

          {activeTab === "listings" &&
            businesses.map((business) => (
              <article
                key={business.name}
                className="border-line flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h2 className="text-ink font-semibold">{business.name}</h2>
                  <p className="text-ink-soft mt-1 text-sm">
                    {business.owner} · {business.description}
                  </p>
                </div>
                <span className="bg-background text-ink-soft rounded-full px-3 py-1 text-xs font-medium">
                  {business.status}
                </span>
              </article>
            ))}

          {activeTab === "reports" &&
            reports.map((report) => (
              <article
                key={report.item}
                className="border-line flex flex-col gap-2 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h2 className="text-ink font-semibold">{report.item}</h2>
                  <p className="text-ink-soft mt-1 text-sm">
                    {report.reason} · {report.reported}
                  </p>
                </div>
                <span className="bg-warn/10 text-warn rounded-full px-3 py-1 text-xs font-medium">
                  Open
                </span>
              </article>
            ))}

          {activeTab === "audit" &&
            auditEntries.map((entry) => (
              <article
                key={`${entry.action}-${entry.time}`}
                className="border-line flex flex-col gap-2 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h2 className="text-ink font-semibold">{entry.action}</h2>
                  <p className="text-ink-soft mt-1 text-sm">{entry.actor}</p>
                </div>
                <time className="text-ink-soft text-sm">{entry.time}</time>
              </article>
            ))}
        </div>
      </section>
    </section>
  );
}
