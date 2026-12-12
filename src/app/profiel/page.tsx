import type { Metadata } from "next";
import { Suspense } from "react";
import { PageTitle } from "@/components/ui";
import { teksten } from "@/content/nl/teksten";
import { requireProfile } from "@/lib/require-profile";
import { ProfileForm } from "./profile-form";

export const metadata: Metadata = { title: teksten.profiel.titel };

export default function ProfielPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4 px-5 py-8">
      <PageTitle>{teksten.profiel.titel}</PageTitle>
      <p className="text-muted">{teksten.profiel.intro}</p>
      <Suspense fallback={<p>{teksten.algemeen.bezig}</p>}>
        <LoadedForm />
      </Suspense>
    </div>
  );
}

async function LoadedForm() {
  const { profile } = await requireProfile();
  // Extra keys (id, birth_date) are ignored: the save action's zod schema strips them.
  return <ProfileForm initial={profile} />;
}
