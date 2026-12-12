import Link from "next/link";
import { Suspense } from "react";
import { site } from "@/config/site";
import { teksten } from "@/content/nl/teksten";
import { getCurrentUser } from "@/lib/supabase/server";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-3">
      <Link href="/" className="font-display text-xl font-extrabold tracking-tight no-underline">
        {site.name}
      </Link>
      {/* Auth state reads cookies, so it renders per request inside Suspense. */}
      <Suspense fallback={<div className="h-11 w-24" aria-hidden="true" />}>
        <HeaderActions />
      </Suspense>
    </header>
  );
}

const pill =
  "inline-flex min-h-11 items-center rounded-full border-[1.5px] border-ink px-4 text-[15px] font-semibold no-underline hover:bg-surface";

async function HeaderActions() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <Link href="/inloggen" className={pill}>
        {teksten.algemeen.inloggen}
      </Link>
    );
  }
  return (
    <nav aria-label="Account" className="flex items-center gap-2">
      <Link href="/dashboard" className="min-h-11 px-2 font-semibold leading-[44px]">
        {teksten.algemeen.dashboard}
      </Link>
      <form action="/auth/uitloggen" method="post">
        <button className={pill}>{teksten.algemeen.uitloggen}</button>
      </form>
    </nav>
  );
}
