"use client";

import { useActionState, useState } from "react";
import { Button, Card, Field, Notice } from "@/components/ui";
import { teksten } from "@/content/nl/teksten";
import type { Profile, TaalItem, WerkervaringItem } from "@/lib/profile/schema";
import { saveProfile, type SaveProfileState } from "./actions";

const t = teksten.profiel;

const emptyJob: WerkervaringItem = { functie: "", werkgever: "", van: "", tot: "", omschrijving: "" };
const emptyTaal: TaalItem = { taal: "", niveau: "goed" };

/** One text per line <-> array, for skills and hobbies. */
const toLines = (xs: readonly string[]) => xs.join("\n");
const fromLines = (s: string) =>
  s
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);

export function ProfileForm({ initial }: { initial: Profile }) {
  const [p, setP] = useState<Profile>(initial);
  const [skillsText, setSkillsText] = useState(toLines(initial.skills));
  const [hobbiesText, setHobbiesText] = useState(toLines(initial.hobbies));
  const [state, action, pending] = useActionState<SaveProfileState, FormData>(saveProfile, {});
  const err = (key: string) => state.fieldErrors?.[key];

  const set = <K extends keyof Profile>(key: K, value: Profile[K]) => setP((prev) => ({ ...prev, [key]: value }));

  const payload: Profile = { ...p, skills: fromLines(skillsText), hobbies: fromLines(hobbiesText) };

  return (
    <form action={action} className="flex flex-col gap-6">
      <input type="hidden" name="profiel" value={JSON.stringify(payload)} />

      <Card className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-extrabold">{t.persoonlijk}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="first_name" label={t.voornaam} autoComplete="given-name" value={p.first_name} error={err("first_name")} onChange={(e) => set("first_name", e.currentTarget.value)} />
          <Field id="last_name" label={t.achternaam} autoComplete="family-name" value={p.last_name} error={err("last_name")} onChange={(e) => set("last_name", e.currentTarget.value)} />
          <Field id="email" label={t.email} type="email" autoComplete="email" value={p.email} error={err("email")} onChange={(e) => set("email", e.currentTarget.value)} />
          <Field id="phone" label={t.telefoon} type="tel" autoComplete="tel" value={p.phone} error={err("phone")} onChange={(e) => set("phone", e.currentTarget.value)} />
          <Field id="city" label={t.woonplaats} autoComplete="address-level2" value={p.city} error={err("city")} onChange={(e) => set("city", e.currentTarget.value)} />
        </div>
      </Card>

      <Card className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-extrabold">{t.opleiding}</h2>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="mbo_niveau" className="font-semibold">{t.niveau}</label>
          <select
            id="mbo_niveau"
            className="min-h-12 rounded-control border-[1.5px] border-line bg-surface px-4"
            value={p.mbo_niveau ?? ""}
            onChange={(e) => set("mbo_niveau", e.currentTarget.value ? Number(e.currentTarget.value) : null)}
          >
            <option value="">{t.niveauKies}</option>
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>Niveau {n}</option>
            ))}
          </select>
        </div>
        <Field id="richting" label={t.richting} hint={t.richtingVoorbeeld} value={p.richting} error={err("richting")} onChange={(e) => set("richting", e.currentTarget.value)} />
        <Field id="crebo" label={t.crebo} inputMode="numeric" maxLength={5} value={p.crebo} error={err("crebo")} onChange={(e) => set("crebo", e.currentTarget.value)} />
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1.5 font-semibold">{t.leerweg}</legend>
          {(["bbl", "bol"] as const).map((lw) => (
            <label key={lw} className="flex min-h-11 items-center gap-3">
              <input type="radio" name="leerweg" className="size-5 accent-accent" checked={p.leerweg === lw} onChange={() => set("leerweg", lw)} />
              {t[lw]}
            </label>
          ))}
        </fieldset>
        <Field id="school" label={t.school} value={p.school} error={err("school")} onChange={(e) => set("school", e.currentTarget.value)} />
      </Card>

      <JobList title={t.werkervaring} hint={t.werkervaringLeeg} prefix="werkervaring" items={p.werkervaring} onChange={(v) => set("werkervaring", v)} err={err} />
      <JobList title={t.stages} prefix="stages" items={p.stages} onChange={(v) => set("stages", v)} err={err} />

      <Card className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-extrabold">{t.talen}</h2>
        {p.talen.map((taal, i) => (
          <div key={i} className="grid gap-3 sm:grid-cols-[1fr_auto_auto] sm:items-end">
            <Field id={`taal-${i}`} label={t.taal} value={taal.taal} error={err(`talen.${i}.taal`)} onChange={(e) => set("talen", p.talen.map((x, j) => (j === i ? { ...x, taal: e.currentTarget.value } : x)))} />
            <div className="flex flex-col gap-1.5">
              <label htmlFor={`taalniveau-${i}`} className="font-semibold">{t.taalNiveau}</label>
              <select
                id={`taalniveau-${i}`}
                className="min-h-12 rounded-control border-[1.5px] border-line bg-surface px-4"
                value={taal.niveau}
                onChange={(e) => set("talen", p.talen.map((x, j) => (j === i ? { ...x, niveau: e.currentTarget.value as TaalItem["niveau"] } : x)))}
              >
                {Object.entries(t.taalNiveaus).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
            <Button type="button" variant="secondary" onClick={() => set("talen", p.talen.filter((_, j) => j !== i))}>
              {t.verwijderen}
            </Button>
          </div>
        ))}
        <Button type="button" variant="secondary" className="self-start" onClick={() => set("talen", [...p.talen, emptyTaal])}>
          + {t.toevoegen}
        </Button>
      </Card>

      <Card className="flex flex-col gap-4">
        <Field as="textarea" id="skills" label={t.skills} hint={t.skillsUitleg} value={skillsText} onChange={(e) => setSkillsText(e.currentTarget.value)} />
        <Field as="textarea" id="hobbies" label={t.hobbies} hint={t.hobbiesUitleg} value={hobbiesText} onChange={(e) => setHobbiesText(e.currentTarget.value)} />
      </Card>

      {state.fieldErrors && <Notice tone="error">{t.fout}</Notice>}
      {state.error && <Notice tone="error">{state.error}</Notice>}
      {state.ok && !pending && <Notice>{teksten.algemeen.opgeslagen}</Notice>}

      <Button type="submit" disabled={pending} className="sticky bottom-4 shadow-lg">
        {pending ? teksten.algemeen.bezig : teksten.algemeen.opslaan}
      </Button>
    </form>
  );
}

function JobList({
  title,
  hint,
  prefix,
  items,
  onChange,
  err,
}: {
  title: string;
  hint?: string;
  prefix: string;
  items: WerkervaringItem[];
  onChange: (items: WerkervaringItem[]) => void;
  err: (key: string) => string | undefined;
}) {
  const update = (i: number, patch: Partial<WerkervaringItem>) =>
    onChange(items.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  return (
    <Card className="flex flex-col gap-4">
      <h2 className="font-display text-xl font-extrabold">{title}</h2>
      {hint && items.length === 0 && <p className="text-muted">{hint}</p>}
      {items.map((job, i) => (
        <fieldset key={i} className="flex flex-col gap-3 border-t border-line pt-4 first-of-type:border-0 first-of-type:pt-0">
          <legend className="sr-only">{`${title} ${i + 1}`}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field id={`${prefix}-${i}-functie`} label={t.functie} value={job.functie} error={err(`${prefix}.${i}.functie`)} onChange={(e) => update(i, { functie: e.currentTarget.value })} />
            <Field id={`${prefix}-${i}-werkgever`} label={t.werkgever} value={job.werkgever} onChange={(e) => update(i, { werkgever: e.currentTarget.value })} />
            <Field id={`${prefix}-${i}-van`} label={t.van} type="month" value={job.van} onChange={(e) => update(i, { van: e.currentTarget.value })} />
            <Field id={`${prefix}-${i}-tot`} label={t.tot} type="month" value={job.tot} onChange={(e) => update(i, { tot: e.currentTarget.value })} />
          </div>
          <Field as="textarea" id={`${prefix}-${i}-omschrijving`} label={t.omschrijving} value={job.omschrijving} onChange={(e) => update(i, { omschrijving: e.currentTarget.value })} />
          <Button type="button" variant="secondary" className="self-start" onClick={() => onChange(items.filter((_, j) => j !== i))}>
            {t.verwijderen}
          </Button>
        </fieldset>
      ))}
      <Button type="button" variant="secondary" className="self-start" onClick={() => onChange([...items, emptyJob])}>
        + {t.toevoegen}
      </Button>
    </Card>
  );
}
