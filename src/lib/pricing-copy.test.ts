import { describe, expect, it } from "vitest";
import { planFeatures, vatNote } from "./pricing-copy";

const launch = [
  { id: "sollicitatie-kit", live: true },
  { id: "abonnementen", live: true },
  { id: "loonstrook", live: false },
  { id: "meldingen", live: false },
] as const;

const allLive = launch.map((m) => ({ ...m, live: true }));

describe("planFeatures", () => {
  it("does not mention alerts while Meldingen is not live", () => {
    const text = [...planFeatures("gratis", launch), ...planFeatures("pro", launch)].join(" ");
    expect(text).not.toMatch(/melding/i);
  });

  it("mentions alerts once Meldingen is live", () => {
    expect(planFeatures("gratis", allLive).join(" ")).toMatch(/2 meldingen/);
    expect(planFeatures("pro", allLive).join(" ")).toMatch(/meldingen/i);
  });

  it("shows the Pro pool size from config", () => {
    expect(planFeatures("pro", launch)[0]).toContain("40");
  });
});

describe("vatNote", () => {
  it("shows the VAT line only for incl-btw", () => {
    expect(vatNote("incl-btw")).toMatch(/incl\. btw/);
    expect(vatNote("geen-btw-regel")).toBe("");
  });
});
