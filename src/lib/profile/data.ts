import "server-only";
import { createClient } from "@/lib/supabase/server";
import { emptyProfile, profileSchema, type Profile } from "./schema";

export type ProfileRow = Profile & { id: string; birth_date: string };

/** Loads the signed-in user's profile (RLS limits it to their own row). Null if none yet. */
export async function getProfile(userId: string): Promise<ProfileRow | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
  if (!data) return null;
  // Normalise DB nulls/unknown shapes into the app's profile shape.
  const parsed = profileSchema.safeParse({ ...emptyProfile, ...stripNulls(data) });
  const profile = parsed.success ? parsed.data : emptyProfile;
  return { ...profile, id: data.id, birth_date: data.birth_date };
}

function stripNulls(row: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(row)) {
    if (k in emptyProfile) out[k] = v;
  }
  return out;
}

/** A profile is "complete enough" for the tools once name and opleiding are filled. */
export function isProfileComplete(p: Profile): boolean {
  return Boolean(p.first_name && p.last_name && p.richting && p.mbo_niveau);
}
