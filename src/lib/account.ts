import "server-only";
import { createAdminClient, createClient } from "@/lib/supabase/server";

/**
 * Hard delete: signs the user out everywhere, then deletes the auth user.
 * All user tables reference auth.users with ON DELETE CASCADE, so every
 * row of this user is removed with it.
 */
export async function deleteAccount(userId: string) {
  const supabase = await createClient();
  // Revoke all sessions first: deleting a user does not invalidate access tokens.
  await supabase.auth.signOut({ scope: "global" });
  const admin = createAdminClient();
  const { error } = await admin.auth.admin.deleteUser(userId);
  if (error) throw new Error(`Account delete failed: ${error.message}`);
}

/** Everything we store about a user, for "download mijn gegevens". Extend per phase. */
export async function exportUserData(userId: string, email: string | null) {
  const supabase = await createClient();
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
  return {
    gedownload_op: new Date().toISOString(),
    account: { id: userId, email },
    profiel: profile ?? null,
  };
}
