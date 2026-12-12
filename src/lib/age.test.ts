import { describe, expect, it } from "vitest";
import { ageOn, isOldEnough } from "./age";

const today = new Date(2026, 11, 12); // 12 December 2026

describe("ageOn", () => {
  it("counts a birthday that already happened this year", () => {
    expect(ageOn("2010-12-12", today)).toBe(16);
  });
  it("does not count a birthday later this year", () => {
    expect(ageOn("2010-12-13", today)).toBe(15);
  });
  it("rejects invalid and future dates", () => {
    expect(ageOn("2010-02-31", today)).toBeNull();
    expect(ageOn("12-12-2010", today)).toBeNull();
    expect(ageOn("2030-01-01", today)).toBeNull();
  });
});

describe("isOldEnough", () => {
  it("allows exactly 16 and blocks 15", () => {
    expect(isOldEnough("2010-12-12", 16, today)).toBe(true);
    expect(isOldEnough("2010-12-13", 16, today)).toBe(false);
  });
  it("blocks unrealistic ages", () => {
    expect(isOldEnough("1880-01-01", 16, today)).toBe(false);
  });
});
