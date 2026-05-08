# blueprint

> A Claude Code skill that produces a module-oriented blueprint **before** any implementation code is written — so Claude doesn't improvise interfaces, data models, or architecture on the fly.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Status](https://img.shields.io/badge/status-v1.0-green.svg)](https://github.com/motodigitalguru-beep/blueprint)
[![Made for](https://img.shields.io/badge/made%20for-Claude%20Code-orange.svg)](https://claude.com/claude-code)

Landing: [flow-code-labs.io](https://www.flow-code-labs.io)

---

## What it solves

Claude Code is good at writing code, but it improvises interfaces, data models, and architecture on the fly. Three modules in, things crash and you start refactoring. Hidden constraints (hosting policies, payment-processor restrictions, GDPR deletion paths) bite in week four.

`/blueprint` runs the concept step *before* any code: adaptive dialog → structured blueprint with module-level interface contracts, data model, security/test/ops spec, risks, hosting and time/cost estimates. **Only then** does Claude build — module by module, without crashing into itself.

## Quick start

```bash
git clone https://github.com/motodigitalguru-beep/blueprint.git
cd blueprint/skill/blueprint
./scripts/install.sh        # symlinks the skill into ~/.claude/skills/blueprint
```

In a Claude Code session, in your project directory:

```
/blueprint
```

The skill asks platform first (web / mobile-cross / desktop / cli / bot / …), then adapts the rest of the questions to what you have. It writes everything to `./docs/konzept/`.

## Phases

| Phase    | Strictness | What's allowed |
|----------|-----------|----------------|
| `draft`  | medium    | `TBD` markers, partial modules — "good enough to direction-check" |
| `locked` | strict    | every section complete, schema-validated, cross-consistency-checked, build-ready |

Lock attempt runs two automated validators:
- **Schema validation** — `konzept.json` against `schema/konzept.schema.json` (ajv)
- **Cross-consistency** — module/-files ↔ JSON ↔ build order ↔ graph edges

Failure produces a precise list of what's missing, not just "draft".

## Output

```
./docs/konzept/
├── vision.md
├── architektur.md
├── datenbankstruktur.md
├── module/
│   ├── auth.md            # with full interface contract
│   ├── habits.md
│   └── …
├── module-graph.md        # mermaid + tabular + build order
├── aufgaben.md            # ordered task list, Claude tracks progress
├── sicherheit.md          # OWASP per-module, GDPR data table, secrets
├── tests-und-qualitaet.md
├── betrieb.md             # CI/CD, logging, error tracking, audit log
├── risiken.md
├── hosting-und-tools.md
├── kosten-und-zeit.md     # complexity score (S/M/L/XL), weeks estimate
├── konzept.json           # machine-readable mirror, validated
└── (conditional)
    ├── compliance.md      # if user data / adult content
    └── migrationen-und-seeds.md  # if database
```

Output language is **German** by default (`vision.md`, `architektur.md`, …) — the skill itself runs in any language; it just writes to those filenames. Re-name later if you want.

## Update mode

Three ways to update an existing concept:

```
/blueprint update                   # guided section-by-section
/blueprint                          # natural-language: "change the stack to Bun"
/blueprint                          # contextual: "module X needs a tags table"
```

Each update shows a diff, waits for confirmation, then writes only the affected files. If the change breaks `locked`-phase guarantees, the phase falls back to `draft` automatically.

## Optional sub-agents

Three opt-in agent hooks for heavier passes (default off, activate via env var):

- `repo-scanner` — first-run scan of an existing repo, kept out of the main context
- `security-auditor` — OWASP/GDPR pass before lock
- `adult-compliance-check` — fresh-search of provider policies (hosting, payment, advertising) when adult-awareness flips on

```bash
SKILL_BLUEPRINT_USE_REPO_SCANNER=1 \
SKILL_BLUEPRINT_USE_SEC_AUDIT=1 \
claude
```

## Validation scripts

```bash
cd skill/blueprint
node scripts/validate.mjs ./path/to/docs/konzept/konzept.json
node scripts/cross-check.mjs ./path/to/docs/konzept
```

`ajv` and `ajv-formats` are installed locally in the skill directory — no project dependency required.

## Status

**v1.0** — used in real projects. The B2C → B2B pivot test (12 files updated consistently in one shot, including row-level security additions and joint-controller analysis) is documented in commit history.

Beta-list and updates: [flow-code-labs.io](https://www.flow-code-labs.io)

## License

MIT — see [LICENSE](./LICENSE).

Author: [Motodigitalguru](https://github.com/motodigitalguru-beep)
