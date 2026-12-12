import type { Metadata } from "next";
import { Suspense } from "react";
import { PageTitle } from "@/components/ui";
import { teksten } from "@/content/nl/teksten";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: teksten.algemeen.inloggen };

export default function InloggenPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-4 px-5 py-8">
      <PageTitle>{teksten.inloggen.titel}</PageTitle>
      <p className="text-muted">{teksten.inloggen.intro}</p>
      <Suspense>
        <LoginForm />
      </Suspense>
    </div>
  );
}
