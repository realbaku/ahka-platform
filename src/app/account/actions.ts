"use server";

import { redirect } from "next/navigation";
import { deleteAccount } from "@/lib/account";
import { getCurrentUser } from "@/lib/supabase/server";

export async function deleteMyAccount(formData: FormData) {
  if (formData.get("bevestig") !== "on") return;
  const user = await getCurrentUser();
  if (!user) redirect("/inloggen");
  // Payments phase: cancel the Mollie subscription here before deleting.
  await deleteAccount(user.id);
  // A public page (not under /account, which requires login).
  redirect("/account-verwijderd");
}
