/**
 * Central site settings. Change the brand name, company details and
 * price display here — everything else in the app reads from this file.
 */
export const site = {
  /** Brand name shown everywhere. Replace when the name is chosen. */
  name: "[MERKNAAM]",
  /** Public URL, used in emails and metadata. Set NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  company: {
    legalName: "AHKA V.O.F.",
    kvk: "[KVK-NUMMER]",
    address: "[ADRES]",
    email: "[E-MAIL]",
  },

  /**
   * How prices are labelled.
   * - "incl-btw": shows "incl. btw" next to prices (normal BTW).
   * - "geen-btw-regel": shows no VAT line (for example when using the KOR).
   */
  priceDisplay: "incl-btw" as "incl-btw" | "geen-btw-regel",

  /** Minimum age to create an account. */
  minimumAge: 16,
} as const;
