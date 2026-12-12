/**
 * Which modules are live. The landing page, pricing and dashboard only
 * show live modules as usable; the rest appear under "Binnenkort".
 * Flip `live` to true when a module launches.
 */
export const modules = [
  { id: "sollicitatie-kit", href: "/sollicitatie-kit", live: true, needsAccount: true },
  { id: "abonnementen", href: "/abonnementen", live: true, needsAccount: false },
  { id: "loonstrook", href: "/loonstrook", live: false, needsAccount: true },
  { id: "meldingen", href: "/meldingen", live: false, needsAccount: true },
] as const;

export type ModuleId = (typeof modules)[number]["id"];
