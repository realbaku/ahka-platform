import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { safeNextPath } from "@/lib/safe-redirect";
import { loginErrorFromSupabase } from "@/lib/auth-errors";

/**
 * Return point for Google login AND for magic links with Supabase's default
 * email templates (PKCE flow): Supabase redirects here with ?code=…, which we
 * swap for a session cookie. The swap needs the "code verifier" cookie that was
 * set when the link was requested, so it only works in the same browser.
 *
 * After launch (Resend SMTP + custom templates) magic links use /auth/confirm
 * instead, which works in any browser. Google keeps using this route.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const next = safeNextPath(searchParams.get("volgende"));

  // Supabase can send the user back with an error instead of a code (e.g. expired link).
  const supabaseError = searchParams.get("error_code") ?? searchParams.get("error");
  if (supabaseError) {
    return NextResponse.redirect(`${origin}/inloggen?fout=${loginErrorFromSupabase(supabaseError)}`);
  }

  const code = searchParams.get("code");
  if (!code) return NextResponse.redirect(`${origin}/inloggen?fout=link`);

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    // Almost always: the link was opened in another browser/app than where it was requested.
    return NextResponse.redirect(`${origin}/inloggen?fout=andere-browser`);
  }

  // /dashboard (and other protected pages) send new users to /welkom when they have no profile yet.
  return NextResponse.redirect(`${origin}${next}`);
}
