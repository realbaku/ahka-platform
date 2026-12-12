import type { Metadata } from "next";
import { Suspense } from "react";
import { Card, PageTitle } from "@/components/ui";
import { teksten, vul } from "@/content/nl/teksten";
import { getCurrentUser } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { DeleteAccountForm } from "./delete-form";

export const metadata: Metadata = { title: teksten.account.titel };

const t = teksten.account;

export default function AccountPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-5 py-8">
      <PageTitle>{t.titel}</PageTitle>
      <Suspense fallback={<p>{teksten.algemeen.bezig}</p>}>
        <AccountDetails />
      </Suspense>
    </div>
  );
}

async function AccountDetails() {
  const user = await getCurrentUser();
  if (!user) redirect("/inloggen");
  return (
    <>
      <p>{vul(t.ingelogdAls, { email: user.email ?? "" })}</p>

      {/* Subscription/billing section is added in the payments phase. */}

      <Card className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">{t.downloadTitel}</h2>
        <p className="text-muted">{t.downloadTekst}</p>
        <a
          href="/account/export"
          download
          className="inline-flex min-h-12 items-center justify-center self-start rounded-control border-[1.5px] border-ink px-5 font-semibold no-underline"
        >
          {t.downloadKnop}
        </a>
      </Card>

      <Card className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">{t.wisTitel}</h2>
        <p className="text-muted">{t.wisTekst}</p>
        <DeleteAccountForm />
      </Card>
    </>
  );
}
