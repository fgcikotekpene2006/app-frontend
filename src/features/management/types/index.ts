import type { UserRole } from "@/config/mock-users";

export type { UserRole } from "@/config/mock-users";

export type ManagementUser = {
  name: string;
  role: UserRole;
};
