# Locked-Checkliste

> Vor dem Übergang `draft → locked` muss **jeder** Punkt durchlaufen. Bei Fail: Phase bleibt `draft`, Skill liefert konkrete Mängelliste.

## Struktur

- [ ] `./docs/konzept/` existiert
- [ ] Alle Pflicht-Dateien vorhanden:
  - [ ] `vision.md`
  - [ ] `architektur.md`
  - [ ] `datenbankstruktur.md` (oder explizit als "keine DB" dokumentiert für CLI/Lib)
  - [ ] `module/` mit ≥ 1 Modul-Datei
  - [ ] `module-graph.md`
  - [ ] `aufgaben.md`
  - [ ] `risiken.md`
  - [ ] `hosting-und-tools.md`
  - [ ] `kosten-und-zeit.md`
  - [ ] `sicherheit.md`
  - [ ] `tests-und-qualitaet.md`
  - [ ] `betrieb.md`
  - [ ] `konzept.json`
- [ ] Bedingt:
  - [ ] `compliance.md` (wenn `awareness.adult: true` oder User-Daten)
  - [ ] `migrationen-und-seeds.md` (wenn DB im Stack)

## Kreuz-Konsistenz-Validierung

> **Zweck:** Verhindert "Geist-Module" — Module, die in einer Doku-Schicht erwähnt sind, in einer anderen aber fehlen. Diese Checks sind **automatisierbar** und sollten beim Lock-Versuch programmatisch laufen, nicht nur als Augenmaß.

### Modul-Schichten müssen deckungsgleich sein

Drei Quellen, **alle drei** müssen denselben Modul-Slug-Satz tragen:

1. **Datei-System:** `./docs/konzept/module/<slug>.md` (außer `_template.md`)
2. **`konzept.json.module[].slug`**
3. **`konzept.json.modulgraph.bauReihenfolge[]`**

**Pro Lock-Versuch automatisch ausführen** (Pseudo-Code, der Skill kann das per Bash):

```bash
ls module/ | grep -v '^_template\.md$' | sed 's/\.md$//' | sort > /tmp/md.txt
jq -r '.module[].slug' konzept.json | sort > /tmp/json.txt
jq -r '.modulgraph.bauReihenfolge[]' konzept.json | sort > /tmp/build.txt
diff /tmp/md.txt /tmp/json.txt   # muss leer sein
diff /tmp/json.txt /tmp/build.txt # muss leer sein
```

- [ ] `module/`-Dateinamen ohne `_template` decken sich exakt mit `konzept.json.module[].slug`
- [ ] `konzept.json.module[].slug` deckt sich exakt mit `konzept.json.modulgraph.bauReihenfolge[]`
- [ ] Slug im Header jeder Modul-Datei (`**Slug:** \`<x>\``) entspricht dem Datei-Namen

### Modul-Erwähnungen vs. Modul-Existenz

Jeder Modul-Slug, der in **anderen** Konzept-Dateien (`module-graph.md`, `aufgaben.md`, `risiken.md`, `sicherheit.md`) als Modul referenziert wird, muss in den drei Schichten oben existieren.

- [ ] Kein in einer MD-Datei als Modul erwähnter Slug ohne Modul-Datei
- [ ] Kein Modul ohne Erwähnung im `module-graph.md`

### Modul-Graph-Kanten vs. Module

Jede Kante in `konzept.json.modulgraph.kanten[]` referenziert nur Slugs, die in `module[]` existieren.

- [ ] Alle `kanten[].from` und `kanten[].to` sind im Modul-Set vorhanden

### Schnittstellen-Vertrag-Konsistenz

Wenn Modul **A** im "Erwartet von außen" eine Funktion / Endpoint von Modul **B** nennt, dann muss **B** diese Funktion / Endpoint im "Gibt nach außen" haben.

- [ ] Stichprobe: jede `erwartet`-Zeile mit Quellen-Modul lässt sich im Quellen-Modul wiederfinden
- [ ] Bei Lock-Verstoß **nicht** automatisch fixen — User-Entscheidung, ob Vertrag oder Erwartung falsch ist

### DB-Entity vs. Modul-Bezug

Jede Entity in `datenbankstruktur.md` (oder `konzept.json.datenbank.entities[]`) wird entweder von einem konkreten Modul beschrieben (Eigentümer-Modul) **oder** als modul-übergreifender Kern (z. B. `users`, `audit_log`) ausgewiesen.

- [ ] Keine "Waisen-Entity": Tabelle existiert in DB-Struktur, aber kein Modul nutzt sie
- [ ] Keine "Phantom-Entity": Modul-Datei referenziert eine Tabelle, die in DB-Struktur fehlt

---

## Inhaltliche Vollständigkeit

- [ ] Jede MD hat den Phase-Header (`> **Phase:** ... · **Stand:** ...`)
- [ ] Keine `TBD`-Marker in Pflicht-Dateien
- [ ] Keine `{{platzhalter}}` mehr
- [ ] `konzept.json` ist syntaktisch valide
- [ ] `konzept.json` validiert gegen `schema/konzept.schema.json`
- [ ] `konzept.json` und MD sind konsistent (Modul-Liste, Stack, Plattform stimmen überein)

## Plattform

- [ ] `plattform.primary` gesetzt
- [ ] `plattform.begruendung` ≥ 1 Satz
- [ ] Plattform-Konsequenzen in `architektur.md` ausgeführt (API-Modell, Auth-Transport, Distribution)
- [ ] Bei `mobile-*` / `desktop` / `browser-ext`: `betrieb.md` hat Distribution-Sektion

## Module

Pro Modul:

- [ ] Zweck (≥ 2 Sätze)
- [ ] Komplexität (S/M/L/XL) **mit** Begründung
- [ ] Schnittstellen-Vertrag: "Gibt nach außen" und "Erwartet von außen" beide gefüllt
- [ ] Interne Funktionen gelistet
- [ ] Abhängigkeiten (mindestens "keine" wenn Wurzel-Modul)
- [ ] Sicherheits-Aspekte (mindestens "keine sensitiven Daten" wenn zutreffend)
- [ ] Pflicht-Tests (Unit/Integration/E2E benannt)
- [ ] Logging/Audit-Events benannt

## Modul-Graph

- [ ] Bau-Reihenfolge enthält alle Module
- [ ] Kein Modul ohne Eintrag im Graph
- [ ] Zyklen-Check durchgelaufen, keine Zyklen oder explizit aufgelöst

## Datenbank (falls vorhanden)

- [ ] Jede Entity hat Felder mit Typ
- [ ] Indizes pro Entity benannt (oder explizit "keine nötig")
- [ ] Relationen pro Entity benannt
- [ ] Naming-Konvention dokumentiert
- [ ] Soft-/Hard-Delete-Policy entschieden

## Sicherheit

- [ ] OWASP-Matrix für jedes Modul gefüllt (Eintrag oder "—")
- [ ] Auth-Methode entschieden, plattform-passend (Cookie vs. Token)
- [ ] Secrets-Management (lokal + CI + Prod) entschieden
- [ ] Rate-Limiting für mindestens Auth + Payment + öffentliche APIs
- [ ] DSGVO-Daten-Tabelle ausgefüllt (Was, Wo, Speicherdauer, Löschpfad, Rechtsgrundlage)
- [ ] Security-Auditor-Agent gelaufen (falls aktiviert) — keine "Kritisch"-Findings offen

## Tests

- [ ] Coverage-Erwartung beziffert
- [ ] Fehlerbehandlungs-Konvention pro Situation entschieden
- [ ] Lint/Format/Typing-Tools benannt
- [ ] Plattform-spezifische Test-Matrix bei mobile/desktop/ext gefüllt

## Betrieb

- [ ] CI-Pipeline beschrieben
- [ ] Deploy-Trigger benannt
- [ ] Rollback-Strategie benannt
- [ ] Logging + Aggregation entschieden
- [ ] Error-Tracking entschieden
- [ ] Health-Checks definiert
- [ ] Backup-Strategie inkl. Restore-Test-Frequenz
- [ ] Audit-Log-Tabelle für sensitive Aktionen ausgefüllt

## Risiken

- [ ] Mindestens drei Top-Risiken mit Schwere und Minderung
- [ ] Bei Adult: Content-spezifische Risiken explizit gelistet
- [ ] Jedes "akzeptierte" Risiko ist explizit als solches markiert

## Kosten & Zeit

- [ ] Gesamt-Score gesetzt (S/M/L/XL)
- [ ] Wochen-Schätzung mit Annahmen
- [ ] Pro-Modul-Aufschlüsselung
- [ ] Laufende Kosten beziffert
- [ ] Plattform-spezifische Einmal-Kosten (Apple Dev, Play, Code-Signing) wo relevant

## Adult-Spezifika (nur wenn `awareness.adult: true`)

- [ ] `compliance.md` existiert
- [ ] Altersverifikation entschieden
- [ ] Hosting-/Payment-/Werbe-Anbieter aktuell recherchiert (idealerweise via `adult-compliance-check` Agent)
- [ ] Mainstream-Anbieter-Verbote in `hosting-und-tools.md` und `risiken.md` festgehalten
- [ ] Content-Moderation-Prozess definiert
