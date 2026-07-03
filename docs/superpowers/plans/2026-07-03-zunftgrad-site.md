# Zunftgrad Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first small Zunftgrad website as an independent Astro project and shape it as a reusable architecture template for handwerk/KMU landing pages.

**Architecture:** Create a separate static Astro site in `/Users/motodigitalguru/Desktop/Zunftgrad`. Keep content in typed data files so the layout can later be reused by swapping industry, proof points, services, pilots, and CTAs. Use full static pages for launch speed, low maintenance, and clean deployment to Vercel or another static host.

**Tech Stack:** Astro 7, Tailwind CSS 3, TypeScript, static HTML output.

---

## File Structure

- Create `/Users/motodigitalguru/Desktop/Zunftgrad/package.json`: project scripts and dependencies.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/astro.config.mjs`: Astro config.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/tailwind.config.mjs`: Tailwind content scanning.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/postcss.config.cjs`: Tailwind/PostCSS wiring.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/tsconfig.json`: Astro TypeScript defaults.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/public/favicon.svg`: simple Zunftgrad mark.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/src/styles/global.css`: brand tokens, base styles, responsive helpers.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/src/data/site.ts`: reusable site content, navigation, services, pilots, audit fields, FAQ.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/src/layouts/Layout.astro`: shared document shell, SEO metadata, header, footer.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/src/components/ProofCard.astro`: reusable proof/pilot card.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/src/components/SectionHeader.astro`: reusable section headline.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/src/pages/index.astro`: homepage.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/src/pages/audit.astro`: audit entry page.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/src/pages/ki-automatisierung.astro`: KI/system page.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/src/pages/praxispiloten.astro`: proof/pilots page.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/src/pages/kontakt.astro`: contact intent page.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/src/pages/impressum.astro`: legal placeholder with Carsten Weber data.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/src/pages/datenschutz.astro`: lean privacy page for the static site.
- Create `/Users/motodigitalguru/Desktop/Zunftgrad/README.md`: local usage and template notes.

## Task 1: Project Scaffold

**Files:**
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/package.json`
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/astro.config.mjs`
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/tailwind.config.mjs`
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/postcss.config.cjs`
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/tsconfig.json`
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/public/favicon.svg`
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/README.md`

- [ ] **Step 1: Create the independent project folder**

Run:

```bash
mkdir -p /Users/motodigitalguru/Desktop/Zunftgrad/public /Users/motodigitalguru/Desktop/Zunftgrad/src
```

Expected: `/Users/motodigitalguru/Desktop/Zunftgrad` exists.

- [ ] **Step 2: Add Astro package config**

Create `/Users/motodigitalguru/Desktop/Zunftgrad/package.json`:

```json
{
  "name": "zunftgrad-site",
  "version": "0.1.0",
  "type": "module",
  "private": true,
  "engines": {
    "node": "24.x"
  },
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro"
  },
  "dependencies": {
    "astro": "^7.0.3",
    "tailwindcss": "^3.4.17"
  },
  "devDependencies": {
    "@types/node": "^22.10.0",
    "autoprefixer": "^10.5.2",
    "typescript": "^5.7.0"
  }
}
```

- [ ] **Step 3: Add config files**

Create `astro.config.mjs`, `tailwind.config.mjs`, `postcss.config.cjs`, and `tsconfig.json` using the same simple static Astro/Tailwind setup as Flow-Code-Labs.

- [ ] **Step 4: Add favicon and README**

Create a minimal SVG mark and README that explains local start, build, and the template idea.

## Task 2: Content Model And Brand System

**Files:**
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/src/data/site.ts`
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/src/styles/global.css`

- [ ] **Step 1: Create reusable site data**

Create `/Users/motodigitalguru/Desktop/Zunftgrad/src/data/site.ts` with these content areas:

```ts
export const site = {
  name: "Zunftgrad",
  claim: "Systembau fürs Handwerk",
  hero: "Wir reden nicht über Digitalisierung. Wir belegen Veränderung.",
  description:
    "Zunftgrad entwickelt KI-gestützte Betriebs- und Automatisierungssysteme für Handwerksbetriebe: auditbasiert, praxistauglich und messbar.",
  email: "kontakt@flow-code-labs.io",
  phone: "+49 1522 10 48 787",
};

export const nav = [
  { label: "Audit", href: "/audit" },
  { label: "KI & Automatisierung", href: "/ki-automatisierung" },
  { label: "Praxispiloten", href: "/praxispiloten" },
  { label: "Kontakt", href: "/kontakt" },
];
```

Add arrays for `principles`, `services`, `auditFields`, `pilots`, `processSteps`, and `faqs` using the approved spec language.

- [ ] **Step 2: Create the visual base**

Create `/Users/motodigitalguru/Desktop/Zunftgrad/src/styles/global.css` with robust handwerk colors, restrained typography, full-width section bands, no decorative floating cards inside cards, and responsive spacing.

Expected visual direction: serious, precise, measurable, more audit/system than glossy tech.

## Task 3: Shared Layout And Components

**Files:**
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/src/layouts/Layout.astro`
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/src/components/SectionHeader.astro`
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/src/components/ProofCard.astro`

- [ ] **Step 1: Build shared layout**

Create a layout with:
- meta title and description
- fixed-width inner content
- header navigation
- primary CTA to `/audit`
- footer with Flow-Code-Labs ownership context
- links to Impressum and Datenschutz

- [ ] **Step 2: Build section header component**

Create a compact component with eyebrow, title, and copy props.

- [ ] **Step 3: Build proof card component**

Create a component for Astarix and B.A.R.T. with fields for title, type, focus, measures, proof note, and status.

## Task 4: Core Pages

**Files:**
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/src/pages/index.astro`
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/src/pages/audit.astro`
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/src/pages/ki-automatisierung.astro`
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/src/pages/praxispiloten.astro`
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/src/pages/kontakt.astro`

- [ ] **Step 1: Create homepage**

Homepage sections:
- Hero: “Wir reden nicht über Digitalisierung. Wir belegen Veränderung.”
- Principle: “Vorher. Maßnahme. Nachher. Beleg.”
- Core services: KI-Integration, Automatisierung, Beratung/Coaching, Systemarchitektur
- Practice pilots: Astarix and B.A.R.T.
- Audit CTA

- [ ] **Step 2: Create audit page**

Explain audit fields, process, expected output, and why the entry is an audit instead of a redesign promise.

- [ ] **Step 3: Create KI & Automatisierung page**

Position AI as operating relief: fewer manual repeats, better preparation, cleaner customer communication, practical automation, AAIOS-supported system logic.

- [ ] **Step 4: Create Praxispiloten page**

Show Astarix and B.A.R.T. as proof-oriented pilots. Use careful language: visible improvement is documented, exact outcomes depend on Ausgangslage, Wettbewerb and Umsetzung.

- [ ] **Step 5: Create contact page**

Create a simple non-backend contact page with mailto CTA and clear fields the visitor should include: Betrieb, Gewerk, Website, aktuelles Problem, gewünschtes Ziel.

## Task 5: Legal Pages

**Files:**
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/src/pages/impressum.astro`
- Create: `/Users/motodigitalguru/Desktop/Zunftgrad/src/pages/datenschutz.astro`

- [ ] **Step 1: Create Impressum**

Use:

```text
Carsten Weber
Ostheimer Str. 42
51103 Köln
Deutschland
Telefon: +49 1522 10 48 787
E-Mail: kontakt@flow-code-labs.io
```

Mark legal text as launch draft until Carsten confirms final business/legal details.

- [ ] **Step 2: Create Datenschutz**

For first version, state that the static website does not use account creation, tracking, cookies, or contact forms. Contact by email/phone is processed only to answer requests. Keep it simple and honest.

## Task 6: Verification And Preview

**Files:**
- Verify all files in `/Users/motodigitalguru/Desktop/Zunftgrad`

- [ ] **Step 1: Install dependencies**

Run:

```bash
npm install
```

Expected: dependencies install successfully.

- [ ] **Step 2: Build the site**

Run:

```bash
npm run build
```

Expected: Astro build succeeds and writes `/Users/motodigitalguru/Desktop/Zunftgrad/dist`.

- [ ] **Step 3: Start local preview**

Run:

```bash
npm run dev -- --host 127.0.0.1
```

Expected: local preview URL opens.

- [ ] **Step 4: Browser QA**

Check desktop and mobile width:
- hero text fits
- navigation is readable
- CTA buttons do not overlap
- proof cards do not claim guarantees
- AAIOS is mentioned as system basis, not overloaded
- contact and legal links work

## Task 7: Commit

**Files:**
- All files in `/Users/motodigitalguru/Desktop/Zunftgrad`

- [ ] **Step 1: Initialize git if needed**

Run:

```bash
git init
```

Expected: Zunftgrad has its own repository.

- [ ] **Step 2: Commit first version**

Run:

```bash
git add .
git commit -m "Build first Zunftgrad site"
```

Expected: first local commit exists.

## Self-Review

Spec coverage:
- Positioning, claim, hero, audit entry, AI/system core, two pilots, AAIOS role, WordPress/static framing, and template structure are covered.

Placeholder scan:
- No content step depends on unknown copy. Open legal and pilot details are handled as visible launch-draft language or careful non-guarantee wording.

Type consistency:
- Site data names are stable: `site`, `nav`, `principles`, `services`, `auditFields`, `pilots`, `processSteps`, `faqs`.
