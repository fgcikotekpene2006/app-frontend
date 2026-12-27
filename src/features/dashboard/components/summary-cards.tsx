"use client";

import Link from "next/link";
import { useRolePreview } from "@/stores/role-preview";

const summaryItems = [
  {
    title: "Verified members",
    value: "74",
    description: "Directory",
    href: "/directory",
  },
  {
    title: "Upcoming events",
    value: "1",
    description: "See them",
    href: "/events",
  },
  {
    title: "My dues status",
    value: "Owing",
    description: "Open dues",
    href: "/dues",
  },
  {
    title: "Profile complete",
    value: "83%",
    description: "Finish it",
    href: "/profile",
  },
];

export default function SummaryCards() {
  const { role } = useRolePreview();
  const items =
    role === "admin"
      ? [
          summaryItems[0],
          summaryItems[1],
          summaryItems[2],
          {
            title: "Pending approvals",
            value: "3",
            description: "Review",
            href: "/admin",
          },
        ]
      : summaryItems;

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <article
          key={item.title}
          className="border-line bg-surface rounded-2xl border p-5"
        >
          <p className="text-ink-soft text-sm font-medium">{item.title}</p>

          <h2 className="font-heading text-ink mt-2 text-3xl font-bold">
            {item.value}
          </h2>

          <Link
            href={item.href}
            className="text-royal mt-1 inline-block text-sm font-semibold"
          >
            {item.description}
          </Link>
        </article>
      ))}
    </section>
  );
}
