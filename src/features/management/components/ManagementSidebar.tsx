"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getRoleLabel } from "@/config/mock-users";
import { useRolePreview } from "@/stores/role-preview";
import { getManagementNavigation } from "../access";

export default function ManagementSidebar() {
  const pathname = usePathname();
  const { role } = useRolePreview();
  const menuItems = getManagementNavigation(role);

  return (
    <aside className="bg-navy flex h-screen w-64 shrink-0 flex-col px-4 py-6 text-white">
      <div className="mb-8">
        <h1 className="text-lg font-bold">FGC &apos;06</h1>
        <p className="text-sm text-white/60">Management Portal</p>
      </div>

      <div className="mb-4">
        <p className="text-xs font-semibold tracking-wider text-white/50 uppercase">
          {getRoleLabel(role)}
        </p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-lg px-3 py-2.5 text-sm transition ${
                isActive
                  ? "bg-white/15 font-semibold text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/15 pt-4">
        <p className="text-sm font-medium">Management account</p>
        <p className="mt-1 text-xs text-white/60">{getRoleLabel(role)}</p>
        <button className="bg-gold text-navy mt-4 w-full rounded-lg px-3 py-2 text-sm font-semibold">
          Sign out
        </button>
      </div>
    </aside>
  );
}
