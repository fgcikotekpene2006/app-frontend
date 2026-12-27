"use client";

import { usePathname } from "next/navigation";
import { mockUser, getRoleLabel } from "@/config/mock-users";
import { useRolePreview } from "@/stores/role-preview";

const pageTitles: Record<string, string> = {
  "/admin": "Overview",
  "/admin/applications": "Membership Applications",
  "/admin/members": "Members",
  "/admin/listings": "Business Listings",
  "/admin/reports": "Reported Content",
  "/admin/announcements": "Announcements",
  "/admin/events": "Events",
  "/admin/audit-log": "Audit Log",
  "/admin/payments": "Payments",
  "/admin/dues": "Dues Management",
  "/admin/financial-reports": "Financial Reports",
  "/admin/permissions": "Roles & Permissions",
  "/admin/settings": "Settings",
};

export default function ManagementHeader() {
  const pathname = usePathname();
  const { role } = useRolePreview();

  const pageTitle =
    pageTitles[pathname] ??
    (pathname.startsWith("/admin/applications/")
      ? "Application Review"
      : "Management");

  return (
    <header className="border-line flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-ink-soft text-sm">
          FGC Ikot Ekpene &apos;06 Network
        </p>

        <h1 className="text-ink mt-1 text-2xl font-semibold">{pageTitle}</h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-ink text-sm font-semibold">{mockUser.name}</p>
          <p className="text-ink-soft text-xs">{getRoleLabel(role)}</p>
        </div>

        <div className="bg-royal flex h-10 w-10 items-center justify-center rounded-full font-semibold text-white">
          {mockUser.name
            .split(" ")
            .map((part) => part[0])
            .join("")}
        </div>
      </div>
    </header>
  );
}
