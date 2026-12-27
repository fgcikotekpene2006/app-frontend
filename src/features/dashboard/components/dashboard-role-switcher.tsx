"use client";

import { rolePreviewOptions } from "@/config/mock-users";
import { useRolePreview } from "@/stores/role-preview";

export default function DashboardRoleSwitcher() {
  const { role, selectRole } = useRolePreview();

  return (
    <select
      aria-label="Preview the app as"
      value={role}
      onChange={(event) => {
        const option = rolePreviewOptions.find(
          (item) => item.value === event.target.value,
        );
        if (option) {
          selectRole(option.value);
        }
      }}
      className="border-line bg-surface text-ink rounded-full border px-4 py-2 text-sm outline-none"
    >
      {rolePreviewOptions.map((item) => (
        <option key={item.value} value={item.value}>
          {item.label}
        </option>
      ))}
    </select>
  );
}
