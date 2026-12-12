import { describe, expect, it } from "vitest";
import { safeNextPath } from "./safe-redirect";

describe("safeNextPath", () => {
  it("keeps relative paths", () => {
    expect(safeNextPath("/profiel")).toBe("/profiel");
  });
  it("blocks other sites and protocol-relative urls", () => {
    expect(safeNextPath("https://evil.example")).toBe("/dashboard");
    expect(safeNextPath("//evil.example")).toBe("/dashboard");
    expect(safeNextPath("/\\evil.example")).toBe("/dashboard");
  });
  it("falls back when empty", () => {
    expect(safeNextPath(null)).toBe("/dashboard");
  });
});
