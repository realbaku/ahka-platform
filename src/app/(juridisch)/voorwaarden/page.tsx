import type { Metadata } from "next";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Algemene voorwaarden" };

// Full draft follows in the launch phase (phase 4).
export default function Page() {
  return (
    <>
      <PageTitle>Algemene voorwaarden</PageTitle>
      <p>Deze tekst volgt binnenkort.</p>
    </>
  );
}
