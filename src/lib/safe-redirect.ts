/**
 * Only allow same-site relative paths as a redirect target, so a crafted
 * link cannot send users to another website after login.
 */
export function safeNextPath(value: string | null | undefined, fallback = "/dashboard"): string {
  if (!value) return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return fallback;
  return value;
}
