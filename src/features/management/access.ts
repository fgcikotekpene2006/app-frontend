import type { RolePreview } from "@/config/mock-users";

export function canAccessAdminScreen(role: RolePreview) {
  return role === "admin";
}

export function canAccessManagementPath(role: RolePreview, pathname: string) {
  return canAccessAdminScreen(role) && pathname === "/admin";
}

export function getManagementNavigation(role: RolePreview) {
  return canAccessAdminScreen(role)
    ? [{ label: "Overview", href: "/admin" }]
    : [];
}
