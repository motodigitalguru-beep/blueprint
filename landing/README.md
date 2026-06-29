# KI-Tresor Landing

Astro landing page for KI-Tresor: a local-first approval vault for AI-assisted work. The page includes a safe clickable demo and an early-access signup form.

The web demo is intentionally not a password vault. It does not accept, store, or transmit real passwords, API keys, recovery codes, or other secrets.

## Setup

```sh
cd landing
npm install
cp .env.example .env
# fill in RESEND_API_KEY, RESEND_AUDIENCE_ID, FROM_EMAIL, and NOTIFY_EMAIL
npm run dev
```

Open http://localhost:4321.

## CLI Prototype

From the repository root, build the local CLI prototype:

```sh
./scripts/build-ki-tresor.sh
```

The binary is written to:

```text
dist/ki-tresor/ki-tresor
```

## Deploy

Targets Vercel via `@astrojs/vercel`.

1. Import the `landing/` directory as a Vercel project.
2. Set root directory to `landing`.
3. Add env vars in Vercel: `RESEND_API_KEY`, `RESEND_AUDIENCE_ID`, `FROM_EMAIL`, `NOTIFY_EMAIL`.
4. Keep the signup form email-only. Do not add fields for passwords, API keys, recovery codes, or customer secrets.
5. Run `npm run build` before publishing changes.

See the broader German launch checklist at:

```text
../docs/ki-tresor-livegang-checkliste.md
```

Suggested production settings:

```text
Framework preset: Astro
Root directory: landing
Build command: npm run build
Output: handled by @astrojs/vercel
Node runtime: 20.x
```

## Data Boundary

The website is only a marketing page, safe simulation, and early-access signup. The local KI-Tresor CLI/Desktop product is where encrypted secret storage happens. The website must not ask visitors to upload or submit real secrets.

## Stack

- Astro 4
- Tailwind CSS
- Resend audience contacts API
- Zod input validation

## Structure

```text
src/
  layouts/Layout.astro
  pages/
    index.astro
    impressum.astro
    datenschutz.astro
    api/signup.ts
  components/
    SignupForm.astro
  styles/global.css
public/favicon.svg
```
