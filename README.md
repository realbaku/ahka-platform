# [MERKNAAM] platform

Dutch web platform that helps 16–27 year olds with work and money paperwork.
Owned by AHKA V.O.F.

Stack: Next.js 16 (App Router, `proxy.ts` instead of `middleware.ts`) · TypeScript · Tailwind CSS 4 · Supabase (EU) · Vitest · Vercel.

## Where to change things

| What | File | Who |
|---|---|---|
| All Dutch UI texts | `src/content/nl/teksten.ts` | Anyone (read the comment at the top) |
| AI prompts (from phase 2) | `prompts/*.md` | Anyone |
| Brand name, VOF details, price display (incl. btw / no VAT line) | `src/config/site.ts` | Kaan |
| Prices and limits (free uses, Pro pool of 40) | `src/config/plans.ts` | Kaan |
| Which modules are live / "binnenkort" | `src/config/modules.ts` | Kaan |
| Colours, fonts, radii (design tokens) | `src/app/globals.css` (`@theme`) | Kaan |

## Setup

1. **Install:** `npm install` (Node 24).
2. **Supabase project:** create one in the **EU (Frankfurt)** region.
3. **Env vars:** copy `.env.example` to `.env.local` and fill in the URL, the publishable key and the secret key (Project Settings → API Keys).
4. **Database:** apply the migrations in `supabase/migrations/`. Pick one way:
   - **CLI:** `npx supabase link --project-ref <ref>`, then `npx supabase db push --remote`. It asks for the database password.
   - **By hand:** paste each migration file, in order, into the Supabase SQL editor.
5. **Auth settings** (Supabase dashboard → Authentication):
   - **URL Configuration:**
     - Site URL: `http://localhost:3000`. Later, your domain.
     - Redirect URLs: add `http://localhost:3000/**` and `https://*-<your-vercel-team>.vercel.app/**` (for previews).
   - **Email templates:** leave the defaults until launch. Supabase only lets you edit them once custom SMTP is set up.
     - With the defaults, magic links use the PKCE flow: `/auth/callback?code=…`. This only works when the link is opened in the same browser where the login was requested. Otherwise the user sees a clear message.
     - At launch we switch to Resend SMTP and the `/auth/confirm?token_hash=…` link, which works in any browser. See [docs/launch-checklist.md](docs/launch-checklist.md).
   - **Google** (optional until launch):
     - Enable the provider with a Client ID and secret from Google Cloud (OAuth client, type "Web").
     - In Google Cloud, add the Supabase callback URL that is shown on the provider page.
6. **Run:** `npm run dev` and open http://localhost:3000

> Until launch, Supabase's built-in email sender only delivers to members of your Supabase organization, and only a few mails per hour. Add your brother to the org to test. At launch we switch to Resend (custom SMTP).

## Scripts

- `npm run dev`: development server
- `npm test`: unit tests (Vitest)
- `npm run typecheck`, `npm run lint`
- `npm run build`: production build

## How it fits together

- `src/proxy.ts` refreshes the Supabase session on every request and sends signed-out visitors away from protected pages.
- Login is by magic link or Google. After the first login, `/welkom` asks for the birth date. Under 16, the account is deleted right away.
- Every table has Row Level Security: users only see their own rows.
- Account deletion is a hard delete. All user tables reference `auth.users` with `on delete cascade`.
- With `cacheComponents` on, anything that reads cookies or the session sits inside `<Suspense>`.
