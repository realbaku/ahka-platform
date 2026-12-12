import { describe, expect, it } from "vitest";
import { loginErrorFromSupabase } from "./auth-errors";

describe("loginErrorFromSupabase", () => {
  it("recognises an expired link", () => {
    expect(loginErrorFromSupabase("otp_expired")).toBe("verlopen");
  });
  it("falls back to a general link error", () => {
    expect(loginErrorFromSupabase("access_denied")).toBe("link");
  });
});
