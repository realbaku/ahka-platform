"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { teksten } from "@/content/nl/teksten";
import { deleteMyAccount } from "./actions";

export function DeleteAccountForm() {
  const [confirmed, setConfirmed] = useState(false);
  return (
    <form action={deleteMyAccount} className="flex flex-col gap-3">
      <label className="flex min-h-11 items-center gap-3">
        <input
          type="checkbox"
          name="bevestig"
          className="size-5 accent-danger"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.currentTarget.checked)}
        />
        {teksten.account.wisCheck}
      </label>
      <Button type="submit" variant="danger" disabled={!confirmed} className="self-start">
        {teksten.account.wisKnop}
      </Button>
    </form>
  );
}
