/**
 * Age in whole years on `today`, from an ISO date string (YYYY-MM-DD).
 * Returns null for an invalid or future date.
 */
export function ageOn(birthDateIso: string, today: Date = new Date()): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDateIso);
  if (!match) return null;
  const [y, m, d] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const birth = new Date(Date.UTC(y, m - 1, d));
  // Reject impossible dates such as 2009-02-31.
  if (birth.getUTCFullYear() !== y || birth.getUTCMonth() !== m - 1 || birth.getUTCDate() !== d) {
    return null;
  }
  const ty = today.getFullYear();
  const tm = today.getMonth() + 1;
  const td = today.getDate();
  let age = ty - y;
  if (tm < m || (tm === m && td < d)) age -= 1;
  return age < 0 ? null : age;
}

export function isOldEnough(birthDateIso: string, minimumAge: number, today?: Date): boolean {
  const age = ageOn(birthDateIso, today);
  return age !== null && age >= minimumAge && age <= 120;
}
