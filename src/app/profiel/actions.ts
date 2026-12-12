"use server";

import { revalidatePath } from "next/cache";
import { profileSchema } from "@/lib/profile/schema";
import { createClient, getCurrentUser } from "@/lib/supabase/server";

export type SaveProfileState = { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };

/** Saves the profile. The form sends the whole profile as JSON in one field. */
export async function saveProfile(_prev: SaveProfileState, formData: FormData): Promise<SaveProfileState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Je bent niet meer ingelogd." };

  let raw: unknown;
  try {
    raw = JSON.parse(String(formData.get("profiel") ?? "{}"));
  } catch {
    return { error: "Er ging iets mis met het formulier." };
  }

  const parsed = profileSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      fieldErrors[key] ??= issue.message;
    }
    return { fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("profiles").update(parsed.data).eq("id", user.id);
  if (error) return { error: "Opslaan lukte niet. Probeer het nog eens." };

  revalidatePath("/dashboard");
  return { ok: true };
}
