import type { Metadata } from "next";
import { ButtonLink, PageTitle } from "@/components/ui";
import { teksten } from "@/content/nl/teksten";

export const metadata: Metadata = { title: teksten.account.gewistTitel, robots: { index: false } };

export default function AccountVerwijderdPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-4 px-5 py-8">
      <PageTitle>{teksten.account.gewistTitel}</PageTitle>
      <p role="status">{teksten.account.gewist}</p>
      <ButtonLink href="/" variant="secondary" className="self-start">
        {teksten.account.naarHome}
      </ButtonLink>
    </div>
  );
}
