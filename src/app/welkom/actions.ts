"use server";

import { redirect } from "next/navigation";
import { site } from "@/config/site";
import { isOldEnough } from "@/lib/age";
import { deleteAccount } from "@/lib/account";
import { createClient, getCurrentUser } from "@/lib/supabase/server";

export type WelkomState = { error?: string };

/**
 * First step after the first login: store the birth date.
 * Under 16: the account (which only holds an email address) is deleted at once.
 */
export async function saveBirthDate(_prev: WelkomState, formData: FormData): Promise<WelkomState> {
  const user = await getCurrentUser();
  if (!user) redirect("/inloggen");

  const birthDate = String(formData.get("birth_date") ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) return { error: "Vul een geldige datum in." };

  if (!isOldEnough(birthDate, site.minimumAge)) {
    await deleteAccount(user.id);
    redirect("/inloggen?fout=leeftijd");
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("profiles")
    .upsert({ id: user.id, birth_date: birthDate, email: user.email ?? "" });
  if (error) return { error: "Opslaan lukte niet. Probeer het nog eens." };

  redirect("/profiel");
}
