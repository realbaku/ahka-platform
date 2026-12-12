import "server-only";
import { redirect } from "next/navigation";
import { getProfile } from "@/lib/profile/data";
import { getCurrentUser } from "@/lib/supabase/server";

/** For signed-in pages: returns user + profile, or sends to /inloggen or /welkom. */
export async function requireProfile() {
  const user = await getCurrentUser();
  if (!user) redirect("/inloggen");
  const profile = await getProfile(user.id);
  if (!profile) redirect("/welkom");
  return { user, profile };
}
