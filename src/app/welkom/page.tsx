import type { Metadata } from "next";
import { PageTitle } from "@/components/ui";
import { teksten } from "@/content/nl/teksten";
import { WelkomForm } from "./welkom-form";

export const metadata: Metadata = { title: teksten.welkom.titel };

export default function WelkomPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-4 px-5 py-8">
      <PageTitle>{teksten.welkom.titel}</PageTitle>
      <p className="text-muted">{teksten.welkom.intro}</p>
      <WelkomForm />
    </div>
  );
}
