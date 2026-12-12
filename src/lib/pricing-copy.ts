import { modules as allModules, type ModuleId } from "@/config/modules";
import { plans } from "@/config/plans";
import { site } from "@/config/site";
import { teksten, vul } from "@/content/nl/teksten";

type ModuleList = ReadonlyArray<{ id: ModuleId; live: boolean }>;

const isLive = (list: ModuleList, id: ModuleId) => list.some((m) => m.id === id && m.live);

/** AI tools: every module except the browser-only Abonnementen-opruimer and Meldingen. */
const AI_MODULES: ModuleId[] = ["sollicitatie-kit", "loonstrook"];

/**
 * Feature lines per plan, built from the live modules, so a module that is
 * not live yet (e.g. Meldingen) never shows up in the pricing.
 */
export function planFeatures(plan: "gratis" | "pro", list: ModuleList = allModules): string[] {
  const t = teksten.prijzen;
  const lines: string[] = [];
  const anyAiLive = AI_MODULES.some((id) => isLive(list, id));

  if (plan === "gratis") {
    if (anyAiLive) lines.push(vul(t.gratisAi, { aantal: String(plans.gratis.aiPerToolPerMonth) }));
    if (isLive(list, "abonnementen")) lines.push(t.abonnementenGratis);
    if (isLive(list, "meldingen")) lines.push(vul(t.gratisMeldingen, { aantal: String(plans.gratis.maxActiveAlerts) }));
  } else {
    if (anyAiLive) lines.push(vul(t.proAi, { aantal: String(plans.pro.aiSharedPoolPerMonth) }));
    if (isLive(list, "meldingen")) lines.push(t.proMeldingen);
    lines.push(t.proOpzeggen);
  }
  return lines;
}

/** The VAT note under the prices, driven by site.priceDisplay. Empty when no VAT line is shown. */
export function vatNote(display: typeof site.priceDisplay = site.priceDisplay): string {
  return display === "incl-btw" ? teksten.prijzen.inclBtw : "";
}
