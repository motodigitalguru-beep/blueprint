# /blueprint Skill

Konzept-Skill für Claude Code. Erstellt vor dem Coden einen modulorientierten Bauplan in `./docs/konzept/`.

## Installation

```bash
./scripts/install.sh
```

Symlinkt diesen Ordner nach `~/.claude/skills/blueprint`. Re-run-safe.

## Aufruf

In einer Claude-Code-Session im Zielprojekt:

```
/blueprint                  # Erstlauf oder Refresh
/blueprint update           # Geführter Update-Dialog
/blueprint <freitext>       # Freitext als Initial-Input
```

Auch in natürlicher Sprache: "ändere im Blueprint Modul X …" oder "im Konzept den Stack auf Bun umstellen".

## Was passiert

1. **Plattform klären** (Web / Mobile / Desktop / CLI / Bot / …) — folgenreichste Eingangs-Entscheidung.
2. **Awareness prüfen** (Adult/NSFW, DSGVO, Minderjährige).
3. **Lücken-Analyse** — Skill stellt nur die noch offenen Fragen.
4. **Vorschau** — kompakte Übersicht (Module, Stack, Hosting, Score, Dauer).
5. **Erst nach Bestätigung** wird `./docs/konzept/` befüllt.
6. **Phase `draft` → `locked`** über die Locked-Checkliste.

## Ordner

```
skill/blueprint/
├── SKILL.md                  Haupt-Anweisung (das Herzstück)
├── README.md                 dieses File
├── schema/
│   └── konzept.schema.json   JSON-Schema für konzept.json
├── templates/                Markdown-Templates für jeden Output
├── checklists/
│   └── locked-checks.md      Vor draft→locked durchlaufen
├── awareness/
│   └── adult-keywords.txt    Trigger-Keywords für Adult-Awareness
├── agents/                   Optionale Sub-Agent-Prompts
│   ├── repo-scanner.md
│   ├── security-auditor.md
│   └── adult-compliance-check.md
└── scripts/
    ├── install.sh            Symlink in ~/.claude/skills/
    └── validate.mjs          konzept.json gegen Schema prüfen
```

## Validierung

```bash
node scripts/validate.mjs ./docs/konzept/konzept.json
```

Braucht `ajv` und `ajv-formats`:

```bash
npm install --no-save ajv ajv-formats
```

## Agent-Hooks (optional)

Drei spezialisierte Sub-Agenten werden an definierten Stellen aufgerufen, wenn aktiviert:

| Hook | Wann | Aktivierung |
|------|------|-------------|
| `repo-scanner` | Erstlauf bei nicht-trivialem Repo | `SKILL_BLUEPRINT_USE_REPO_SCANNER=1` oder per Aufruf-Anweisung |
| `security-auditor` | Vor `locked` | `SKILL_BLUEPRINT_USE_SEC_AUDIT=1` |
| `adult-compliance-check` | Bei `awareness.adult: true` | `SKILL_BLUEPRINT_USE_ADULT_CHECK=1` (stark empfohlen) |

Default: aus. Skill funktioniert ohne, Agenten kommen als saubere Erweiterung.

## Phasen

- **`draft`** — schnelle Richtung, `TBD` erlaubt.
- **`locked`** — bau-reif, keine Lücken, gegen Schema validiert.

## Source of Truth

- **Markdown** in `./docs/konzept/` ist authoritativ.
- `konzept.json` ist maschinenlesbares Spiegelbild für Validierung und Tools.
- Bei Konflikten gewinnt Markdown.
