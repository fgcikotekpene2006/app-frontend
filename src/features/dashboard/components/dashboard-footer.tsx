"use client";

import { UserRound, LogOut } from "lucide-react";
import { getRoleLabel } from "@/config/mock-users";
import { useRolePreview } from "@/stores/role-preview";

export default function DashboardFooter() {
  const { role } = useRolePreview();

  return (
    <footer className="border-line mt-8 flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-royal/10 text-royal flex size-10 items-center justify-center rounded-full">
          <UserRound size={20} />
        </div>

        <div>
          <p className="text-ink text-sm font-semibold">{getRoleLabel(role)}</p>
          <p className="text-ink-soft text-xs">Class of 2006</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <a
          href="/profile"
          className="text-royal text-sm font-semibold hover:underline"
        >
          My profile
        </a>

        <button className="text-ink-soft flex items-center gap-2 text-sm">
          <LogOut size={16} />
          Sign out
        </button>
      </div>
    </footer>
  );
}
