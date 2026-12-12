import { NextResponse } from "next/server";
import { exportUserData } from "@/lib/account";
import { getCurrentUser } from "@/lib/supabase/server";

/** "Download mijn gegevens": all stored data of the signed-in user as JSON. */
export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.redirect(new URL("/inloggen", request.url));

  const data = await exportUserData(user.id, user.email);
  return new NextResponse(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="mijn-gegevens.json"',
      "Cache-Control": "no-store",
    },
  });
}
