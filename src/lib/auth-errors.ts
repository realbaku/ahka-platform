/** Login error keys used in /inloggen?fout=… (texts live in teksten.inloggen). */
export type LoginErrorKey = "link" | "verlopen" | "andere-browser" | "leeftijd";

/** Maps an error code Supabase puts on the redirect URL to our error key. */
export function loginErrorFromSupabase(code: string): LoginErrorKey {
  if (code === "otp_expired") return "verlopen";
  return "link";
}
