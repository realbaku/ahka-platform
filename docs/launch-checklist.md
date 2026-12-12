# Launch checklist (phase 4)

Work through this in order. Items get added as we build.

## Before launch week
- [ ] Brand name chosen → update `src/config/site.ts` (`name`).
- [ ] Domain bought (1–2 weeks before launch: Mollie and DNS need time).
- [ ] AHKA V.O.F. registered at KVK → fill in KVK number, address and email in `src/config/site.ts`.
- [ ] Decide on KOR → set `priceDisplay` in `src/config/site.ts`.

## Email and login
- [ ] Resend account created, domain verified (DNS records).
- [ ] **Supabase → Authentication → SMTP: set up Resend as custom SMTP.**
- [ ] **Change the "Magic link" AND "Confirm signup" email templates to the token_hash link:**
      `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email`
      (Until then, login uses the default templates and the PKCE `?code=` flow, which only works when the link is opened in the same browser.)
- [ ] After the switch: test login with the link opened in another browser / mail app.
- [ ] Supabase → URL Configuration: Site URL = production domain; Redirect URLs include the domain and Vercel previews.
- [ ] Google OAuth: consent screen with domain, app name and privacy link; production callback URL added.

## Hosting (move off free tiers)
- [ ] **Upgrade Vercel to Pro** (Hobby is not allowed for commercial use).
- [ ] **Upgrade Supabase to Pro** (no pausing, daily backups).
- [ ] Production env vars set in Vercel (see `.env.example`).
- [ ] Custom domain connected in Vercel, HTTPS works.

## Payments
- [ ] Mollie account approved (needs KVK + live site with legal pages).
- [ ] Mollie live API key in Vercel; webhook URL reachable.

## Legal and quality
- [ ] Privacyverklaring, algemene voorwaarden, cookieverklaring reviewed by a professional.
- [ ] Accessibility pass (WCAG AA) and mobile performance check.
