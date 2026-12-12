import { describe, expect, it } from "vitest";
import { emptyProfile, profileSchema } from "./schema";

describe("profileSchema", () => {
  it("accepts an empty profile", () => {
    expect(profileSchema.safeParse(emptyProfile).success).toBe(true);
  });

  it("rejects a crebo that is not up to 5 digits", () => {
    const r = profileSchema.safeParse({ ...emptyProfile, crebo: "12AB3" });
    expect(r.success).toBe(false);
  });

  it("rejects an unknown leerweg", () => {
    const r = profileSchema.safeParse({ ...emptyProfile, leerweg: "deeltijd" });
    expect(r.success).toBe(false);
  });

  it("requires a job title in each work experience item", () => {
    const r = profileSchema.safeParse({
      ...emptyProfile,
      werkervaring: [{ functie: "", werkgever: "Bakker", van: "", tot: "", omschrijving: "" }],
    });
    expect(r.success).toBe(false);
  });
});
