import { describe, expect, it } from "vitest";
import { canAccessAdminScreen } from "./access";

describe("admin screen access", () => {
  it("allows only the administrator role", () => {
    expect(canAccessAdminScreen("admin")).toBe(true);
    expect(canAccessAdminScreen("member")).toBe(false);
    expect(canAccessAdminScreen("finance_admin")).toBe(false);
    expect(canAccessAdminScreen("super_admin")).toBe(false);
    expect(canAccessAdminScreen("pending")).toBe(false);
    expect(canAccessAdminScreen("signed_out")).toBe(false);
  });
});
