import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ButtonLink, Card, Notice, PageTitle } from "@/components/ui";
import { modules } from "@/config/modules";
import { teksten, vul } from "@/content/nl/teksten";
import { isProfileComplete } from "@/lib/profile/data";
import { requireProfile } from "@/lib/require-profile";

export const metadata: Metadata = { title: teksten.algemeen.dashboard };

export default function DashboardPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-5 py-8">
      <Suspense fallback={<p>{teksten.algemeen.bezig}</p>}>
        <Dashboard />
      </Suspense>
    </div>
  );
}

async function Dashboard() {
  const { profile } = await requireProfile();
  const t = teksten.dashboard;
  return (
    <>
      <PageTitle>{profile.first_name ? vul(t.hallo, { naam: profile.first_name }) : t.halloZonderNaam}</PageTitle>

      {!isProfileComplete(profile) && (
        <div className="flex flex-col gap-3">
          <Notice>{t.profielNietAf}</Notice>
          <ButtonLink href="/profiel" className="self-start">
            {t.naarProfiel}
          </ButtonLink>
        </div>
      )}

      <ul className="grid gap-4 sm:grid-cols-2">
        {modules.map((m) => {
          const tm = teksten.modules[m.id];
          return (
            <li key={m.id}>
              <Card className="flex h-full flex-col gap-2">
                <h2 className="text-lg font-semibold">{tm.naam}</h2>
                <p className="text-muted">{tm.kort}</p>
                {m.live ? (
                  <Link href={m.href} className="mt-auto inline-flex min-h-11 items-center font-semibold text-accent">
                    {tm.actie} →
                  </Link>
                ) : (
                  <p className="mt-auto text-sm font-semibold text-muted">{teksten.algemeen.binnenkort}</p>
                )}
              </Card>
            </li>
          );
        })}
      </ul>

      <nav aria-label="Instellingen" className="flex flex-wrap gap-3">
        <ButtonLink href="/profiel" variant="secondary">
          {teksten.algemeen.profiel}
        </ButtonLink>
        <ButtonLink href="/account" variant="secondary">
          {teksten.algemeen.account}
        </ButtonLink>
      </nav>
    </>
  );
}
