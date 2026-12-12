import { describe, expect, it } from "vitest";
import { isRateLimitError, loginErrorFromSupabase } from "./auth-errors";

describe("isRateLimitError", () => {
  it("detects Supabase's email rate limit", () => {
    expect(isRateLimitError({ status: 429, code: "over_email_send_rate_limit" })).toBe(true);
    expect(isRateLimitError({ code: "over_request_rate_limit" })).toBe(true);
  });
  it("ignores other errors", () => {
    expect(isRateLimitError({ status: 400, code: "validation_failed" })).toBe(false);
    expect(isRateLimitError(null)).toBe(false);
  });
});

describe("loginErrorFromSupabase", () => {
  it("recognises an expired link", () => {
    expect(loginErrorFromSupabase("otp_expired")).toBe("verlopen");
  });
  it("falls back to a general link error", () => {
    expect(loginErrorFromSupabase("access_denied")).toBe("link");
  });
});
