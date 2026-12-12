import Link from "next/link";
import { site } from "@/config/site";
import { teksten } from "@/content/nl/teksten";

export function SiteFooter() {
  const { company } = site;
  return (
    <footer className="mx-auto w-full max-w-5xl px-5 py-8 text-sm text-muted">
      <p>
        {company.legalName} · KVK {company.kvk} · {company.address}
      </p>
      <nav aria-label="Juridisch" className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        <Link href="/privacy">{teksten.footer.privacy}</Link>
        <Link href="/voorwaarden">{teksten.footer.voorwaarden}</Link>
        <Link href="/cookies">{teksten.footer.cookies}</Link>
        <a href={`mailto:${company.email}`}>{company.email}</a>
      </nav>
    </footer>
  );
}
