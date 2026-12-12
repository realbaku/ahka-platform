import { z } from "zod";
import { site } from "@/config/site";
import { isOldEnough } from "@/lib/age";

const shortText = z.string().trim().max(120);
const longText = z.string().trim().max(1000);

export const werkervaringItem = z.object({
  functie: shortText.min(1),
  werkgever: shortText,
  van: z.string().regex(/^\d{4}-\d{2}$/).or(z.literal("")), // YYYY-MM
  tot: z.string().regex(/^\d{4}-\d{2}$/).or(z.literal("")), // empty = nu
  omschrijving: longText,
});

export const taalItem = z.object({
  taal: shortText.min(1),
  niveau: z.enum(["moedertaal", "vloeiend", "goed", "basis"]),
});

export const birthDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Vul een geldige datum in.")
  .refine((v) => isOldEnough(v, site.minimumAge), {
    message: `Je moet minimaal ${site.minimumAge} jaar zijn.`,
  });

export const profileSchema = z.object({
  first_name: shortText,
  last_name: shortText,
  email: z.union([z.literal(""), z.email().max(200)]),
  phone: z.string().trim().max(30),
  city: shortText,
  mbo_niveau: z.coerce.number().int().min(1).max(4).nullable(),
  richting: shortText,
  crebo: z.string().trim().regex(/^\d{0,5}$/, "Een crebo-nummer heeft 5 cijfers."),
  leerweg: z.enum(["bbl", "bol"]).nullable(),
  school: shortText,
  werkervaring: z.array(werkervaringItem).max(20),
  stages: z.array(werkervaringItem).max(20),
  talen: z.array(taalItem).max(10),
  skills: z.array(shortText.min(1)).max(30),
  hobbies: z.array(shortText.min(1)).max(20),
});

export type Profile = z.infer<typeof profileSchema>;
export type WerkervaringItem = z.infer<typeof werkervaringItem>;
export type TaalItem = z.infer<typeof taalItem>;

export const emptyProfile: Profile = {
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  city: "",
  mbo_niveau: null,
  richting: "",
  crebo: "",
  leerweg: null,
  school: "",
  werkervaring: [],
  stages: [],
  talen: [],
  skills: [],
  hobbies: [],
};
