import Link from "next/link";
import { ButtonLink, Card } from "@/components/ui";
import { modules } from "@/config/modules";
import { plans } from "@/config/plans";
import { site } from "@/config/site";
import { teksten } from "@/content/nl/teksten";
import { formatEuro } from "@/lib/format";

const h = teksten.home;
const pr = teksten.prijzen;

export default function HomePage() {
  const live = modules.filter((m) => m.live);
  const soon = modules.filter((m) => !m.live);

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-14 px-5 pb-10 pt-6 sm:pt-12">
      <section className="flex max-w-2xl flex-col gap-4">
        <p className="self-start rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent-hover">{h.label}</p>
        <h1 className="font-display text-[40px] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          {h.titel}{" "}
          <span className="bg-[linear-gradient(transparent_58%,var(--color-highlight)_58%)] px-0.5">{h.titelAccent}</span>
        </h1>
        <p className="text-lg text-muted">{h.intro}</p>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <ButtonLink href="/inloggen" className="min-h-13 text-lg">
            {h.knop}
          </ButtonLink>
          <p className="text-center text-sm text-muted sm:text-left">{h.onderKnop}</p>
        </div>
      </section>

      <section aria-labelledby="modules" className="flex flex-col gap-4">
        <h2 id="modules" className="font-display text-3xl font-extrabold tracking-tight">{h.modulesTitel}</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {live.map((m) => {
            const tm = teksten.modules[m.id];
            return (
              <li key={m.id}>
                <Card className="flex h-full flex-col gap-2">
                  <h3 className="text-lg font-semibold">{tm.naam}</h3>
                  {!m.needsAccount && <p className="text-sm font-semibold text-accent-hover">{teksten.algemeen.gratisZonderAccount}</p>}
                  <p className="text-muted">{tm.kort}</p>
                  <Link href={m.href} className="mt-auto inline-flex min-h-11 items-center font-semibold text-accent">
                    {tm.actie} →
                  </Link>
                </Card>
              </li>
            );
          })}
        </ul>
        {soon.length > 0 && (
          <div className="rounded-card border-[1.5px] border-dashed border-line px-5 py-4">
            <p className="text-sm font-semibold text-muted">{teksten.algemeen.binnenkort}</p>
            <p>{soon.map((m) => teksten.modules[m.id].naam).join(" · ")}</p>
          </div>
        )}
      </section>

      <section aria-labelledby="prijzen" className="flex flex-col gap-4">
        <h2 id="prijzen" className="font-display text-3xl font-extrabold tracking-tight">{h.prijsTitel}</h2>
        <div className="grid grid-cols-2 gap-3 sm:max-w-xl">
          <Card className="flex flex-col gap-1">
            <p className="font-semibold">{pr.gratisNaam}</p>
            <p className="font-display text-3xl font-extrabold">{formatEuro(plans.gratis.priceCents)}</p>
            <p className="text-sm text-muted">{pr.gratisUitleg}</p>
          </Card>
          <div className="flex flex-col gap-1 rounded-card bg-accent p-5 text-on-accent">
            <p className="font-semibold">{pr.proNaam}</p>
            <p className="font-display text-3xl font-extrabold">
              {formatEuro(plans.pro.priceCents)}
              <span className="font-sans text-sm font-medium">{pr.perMaand}</span>
            </p>
            <p className="text-sm">{pr.proUitleg}</p>
          </div>
        </div>
        <p className="text-sm text-muted">
          {site.priceDisplay === "incl-btw" ? `${pr.inclBtw} ` : ""}
          {pr.geenVerborgenKosten}
        </p>
      </section>

      <section className="flex flex-col gap-2 rounded-card bg-ink p-6 text-page sm:max-w-2xl">
        <h2 className="text-lg font-semibold">{h.privacyTitel}</h2>
        <p className="opacity-90">{h.privacyTekst}</p>
      </section>

      <section aria-labelledby="faq" className="flex flex-col gap-3 sm:max-w-2xl">
        <h2 id="faq" className="font-display text-3xl font-extrabold tracking-tight">{h.faqTitel}</h2>
        {teksten.faq.map((item) => (
          <details key={item.vraag} className="rounded-card bg-surface px-5 py-3">
            <summary className="min-h-11 cursor-pointer py-2 font-semibold">{item.vraag}</summary>
            <p className="pb-2 text-muted">{item.antwoord}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
