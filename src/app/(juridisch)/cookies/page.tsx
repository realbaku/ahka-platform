import type { Metadata } from "next";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Cookieverklaring" };

// Full draft follows in the launch phase (phase 4).
export default function Page() {
  return (
    <>
      <PageTitle>Cookieverklaring</PageTitle>
      <p>Deze tekst volgt binnenkort.</p>
    </>
  );
}
