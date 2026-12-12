/** Login error keys used in /inloggen?fout=… (texts live in teksten.inloggen). */
export type LoginErrorKey = "link" | "verlopen" | "andere-browser" | "leeftijd";

/** True when Supabase refused to send a login mail because of its rate limit. */
export function isRateLimitError(error: { status?: number; code?: string } | null | undefined): boolean {
  if (!error) return false;
  return error.status === 429 || error.code === "over_email_send_rate_limit" || error.code === "over_request_rate_limit";
}

/** Maps an error code Supabase puts on the redirect URL to our error key. */
export function loginErrorFromSupabase(code: string): LoginErrorKey {
  if (code === "otp_expired") return "verlopen";
  return "link";
}
