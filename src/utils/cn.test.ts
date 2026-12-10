import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("merges Tailwind classes correctly", () => {
    expect(cn("bg-blue-500", "bg-red-500")).toBe("bg-red-500");
  });

  it("combines multiple classes", () => {
    expect(cn("text-sm", "font-bold")).toBe("text-sm font-bold");
  });
});