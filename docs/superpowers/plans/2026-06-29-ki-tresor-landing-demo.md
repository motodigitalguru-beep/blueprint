# KI-Tresor Landing Demo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the existing `landing/` homepage with a KI-Tresor sales page and safe clickable demo that never accepts real secrets.

**Architecture:** Keep the existing Astro landing project. Build the page as a static Astro homepage with one interactive client-side demo embedded in `index.astro`, using Tailwind utility classes and a tiny inline script for demo state.

**Tech Stack:** Astro 4, Tailwind CSS, existing `SignupForm`, browser verification with the local dev server.

---

## File Structure

- Modify `landing/src/pages/index.astro`: rewrite homepage content for KI-Tresor, add product mockup, clickable demo, security, pricing, and CTA sections.
- Modify `landing/src/styles/global.css`: minimal base improvements only if needed.

## Task 1: Rewrite Homepage Content

**Files:**
- Modify: `landing/src/pages/index.astro`

- [ ] Replace the blueprint copy with KI-Tresor positioning.
- [ ] Add first-viewport product signal: `KI-Tresor`, local AI vault promise, and product mockup.
- [ ] Keep `SignupForm` for early access.
- [ ] Include sections: problem, solution flow, clickable demo, security, pricing, final CTA.
- [ ] Ensure the page never asks for real passwords or API keys.

## Task 2: Add Safe Clickable Demo

**Files:**
- Modify: `landing/src/pages/index.astro`

- [ ] Add demo data for `OpenAI API Key`, `Plesk Kunde A`, and `WordPress Wartung`.
- [ ] Add buttons for approve/deny.
- [ ] On approve, show `secret-present`, not a real value.
- [ ] On deny, show blocked status.
- [ ] Append audit-style metadata rows without username or secret.
- [ ] Add a visible note that the demo is a simulation and real secrets stay local.

## Task 3: Visual Polish and Responsive Checks

**Files:**
- Modify: `landing/src/pages/index.astro`
- Modify: `landing/src/styles/global.css` only if needed.

- [ ] Make layout responsive for desktop and mobile.
- [ ] Use a serious control-center style, not cloud-upload language.
- [ ] Keep cards only for repeated items and mockup surfaces.
- [ ] Avoid text overlap and oversized typography inside compact panels.

## Task 4: Verify

**Commands:**

```bash
cd landing
npm run build
npm run dev
```

- [ ] Verify build succeeds.
- [ ] Open local dev server in browser.
- [ ] Check desktop and mobile screenshots.
- [ ] Click approve/deny in demo and confirm state changes.
- [ ] Confirm no real secret input exists.

## Self-Review

Spec coverage:

- Landingpage: Task 1.
- Safe clickable demo: Task 2.
- No cloud secret storage: Tasks 1 and 2.
- Responsive product look: Task 3.
- Build and browser verification: Task 4.

Placeholder scan:

- No unresolved implementation placeholders.

Type consistency:

- Demo state uses fixed sample entries and audit rows only; no persistent storage.
