import "server-only";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { createAdminClient, createClient } from "@/lib/supabase/server";

/**
 * Hard delete: signs the user out everywhere, deletes the auth user and
 * clears the session cookies. All user tables reference auth.users with
 * ON DELETE CASCADE, so every row of this user is removed with it.
 * Call only from a Server Action (cookies can be changed there).
 */
export async function deleteAccount(userId: string) {
  const supabase = await createClient();
  // Revoke all sessions first: deleting a user does not invalidate access tokens.
  await supabase.auth.signOut({ scope: "global" });

  const admin = createAdminClient();
  const { error } = await admin.auth.admin.deleteUser(userId);
  if (error) throw new Error(`Account delete failed: ${error.message}`);

  // signOut keeps the local session when the API call fails, so remove the
  // Supabase auth cookies ourselves (names start with "sb-", may be chunked).
  const cookieStore = await cookies();
  for (const c of cookieStore.getAll()) {
    if (c.name.startsWith("sb-")) cookieStore.delete(c.name);
  }

  // The header lives in the root layout, which client navigation does not
  // re-render. Invalidate it so it shows the signed-out state.
  revalidatePath("/", "layout");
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
