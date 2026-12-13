"use client";

import { useState } from "react";

const roles = [
  "Signed out (public)",
  "Pending applicant",
  "Member",
  "Administrator",
  "Finance Administrator",
  "Super Administrator",
];

export default function DashboardRoleSwitcher() {
  const [role, setRole] = useState("Member");

  return (
    <select
      value={role}
      onChange={(event) => setRole(event.target.value)}
      className="border-line bg-surface text-ink rounded-full border px-4 py-2 text-sm outline-none"
    >
      {roles.map((item) => (
        <option key={item} value={item}>
          {item}
        </option>
      ))}
    </select>
  );
}
