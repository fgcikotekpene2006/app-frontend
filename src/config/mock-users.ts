export type UserRole = "member" | "admin" | "finance_admin" | "super_admin";

export type RolePreview = UserRole | "signed_out" | "pending";

export const rolePreviewOptions: { value: RolePreview; label: string }[] = [
  { value: "signed_out", label: "Signed out (public)" },
  { value: "pending", label: "Pending applicant" },
  { value: "member", label: "Member" },
  { value: "admin", label: "Administrator" },
  { value: "finance_admin", label: "Finance Administrator" },
  { value: "super_admin", label: "Super Administrator" },
];

export const mockUser = {
  name: "Ekemini Udo",
  role: "member" as UserRole,
};

export function getRoleLabel(role: RolePreview) {
  return (
    rolePreviewOptions.find((option) => option.value === role)?.label ??
    "Member"
  );
}
