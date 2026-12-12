"use client";

import { useActionState } from "react";
import { Button, Field } from "@/components/ui";
import { teksten } from "@/content/nl/teksten";
import { saveBirthDate, type WelkomState } from "./actions";

export function WelkomForm() {
  const [state, action, pending] = useActionState<WelkomState, FormData>(saveBirthDate, {});
  return (
    <form action={action} className="flex flex-col gap-4">
      <Field
        id="birth_date"
        name="birth_date"
        label={teksten.welkom.geboortedatumLabel}
        type="date"
        required
        autoComplete="bday"
        error={state.error}
      />
      <Button type="submit" disabled={pending}>
        {pending ? teksten.algemeen.bezig : teksten.welkom.knop}
      </Button>
    </form>
  );
}
