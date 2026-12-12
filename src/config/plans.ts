/**
 * Plans and limits. Change the numbers here; the limit checks read them.
 * Prices are in euro cents, including BTW.
 */
export const plans = {
  gratis: {
    priceCents: 0,
    /** AI generations per tool per calendar month. */
    aiPerToolPerMonth: 1,
    maxActiveAlerts: 2,
  },
  pro: {
    priceCents: 300,
    /** One shared pool of AI generations per calendar month, across all tools (fair use). */
    aiSharedPoolPerMonth: 40,
    maxActiveAlerts: Infinity,
  },
} as const;

export type PlanId = keyof typeof plans;
