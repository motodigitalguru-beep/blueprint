# blueprint — landing page

Astro landing page for the `/blueprint` Claude Code skill, with a Resend-backed
beta signup form.

## Setup

```sh
cd landing
npm install
cp .env.example .env
# fill in RESEND_API_KEY and RESEND_AUDIENCE_ID
npm run dev
```

Open http://localhost:4321.

## Deploy

Targets Vercel via `@astrojs/vercel`.

1. Push the parent repo to GitHub (already done)
2. Import the `landing/` directory as a Vercel project (root directory: `landing`)
3. Add env vars in Vercel: `RESEND_API_KEY`, `RESEND_AUDIENCE_ID`

## Stack

- Astro 4 (server output, Vercel adapter)
- Tailwind CSS
- Resend (audience contacts API)
- Zod (input validation)

## Structure

```
src/
  layouts/Layout.astro       — base HTML + meta
  pages/
    index.astro              — the landing page
    api/signup.ts            — POST endpoint, validates + adds to Resend audience
  components/
    SignupForm.astro         — email form with client-side fetch
  styles/global.css
public/favicon.svg
```
