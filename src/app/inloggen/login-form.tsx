"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button, Field, Notice } from "@/components/ui";
import { teksten, vul } from "@/content/nl/teksten";
import { createClient } from "@/lib/supabase/client";
import { safeNextPath } from "@/lib/safe-redirect";
import { isRateLimitError, type LoginErrorKey } from "@/lib/auth-errors";

const t = teksten.inloggen;

const errorTexts: Record<LoginErrorKey, string> = {
  link: t.foutLink,
  verlopen: t.foutVerlopen,
  "andere-browser": t.foutAndereBrowser,
  leeftijd: t.foutLeeftijd,
};

export function LoginForm() {
  const params = useSearchParams();
  const next = safeNextPath(params.get("volgende"));
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "te-vaak">("idle");
  // The ?fout= message only describes the previous attempt; hide it once the user tries again.
  const [urlErrorDismissed, setUrlErrorDismissed] = useState(false);
  const urlError = urlErrorDismissed ? undefined : (errorTexts[params.get("fout") as LoginErrorKey] as string | undefined);

  function clearOldError() {
    setUrlErrorDismissed(true);
    // Also drop ?fout= and Supabase's #error=… from the address bar (keeps ?volgende=).
    const keep = params.get("volgende");
    window.history.replaceState(null, "", keep ? `/inloggen?volgende=${encodeURIComponent(keep)}` : "/inloggen");
  }

  async function sendLink(e: FormEvent) {
    e.preventDefault();
    clearOldError();
    setStatus("sending");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
        emailRedirectTo: `${window.location.origin}/auth/callback?volgende=${encodeURIComponent(next)}`,
      },
    });
    if (!error) setStatus("sent");
    else setStatus(isRateLimitError(error) ? "te-vaak" : "error");
  }

  async function google() {
    clearOldError();
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?volgende=${encodeURIComponent(next)}`,
      },
    });
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col gap-2 rounded-card bg-surface p-5" role="status">
        <h2 className="font-display text-xl font-extrabold">{t.verstuurdTitel}</h2>
        <p>{vul(t.verstuurd, { email })}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {urlError && <Notice tone="error">{urlError}</Notice>}
      {status === "error" && <Notice tone="error">{t.foutAlgemeen}</Notice>}
      {status === "te-vaak" && <Notice tone="error">{t.foutTeVaak}</Notice>}

      <form onSubmit={sendLink} className="flex flex-col gap-3">
        <Field
          id="email"
          label={t.emailLabel}
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          value={email}
          onChange={(e) => setEmail(e.currentTarget.value)}
        />
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? teksten.algemeen.bezig : t.knop}
        </Button>
      </form>

      <p className="text-center text-sm text-muted">{t.of}</p>

      <Button type="button" variant="secondary" onClick={google}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z" />
          <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
          <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8z" />
          <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
        </svg>
        {t.google}
      </Button>
    </div>
  );
}
