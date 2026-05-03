# `/blueprint` — Konzept-Skill für Claude Code

**Stand:** 2026-05-03
**Autor:** Motodigitalguru, geplant gemeinsam mit Claude

---

## Zweck

`/blueprint` ist ein Claude-Code-Skill, der **vor jedem Coding** einen vollständigen, modulorientierten Bauplan für Web-Apps erstellt. Ziel: Claude muss beim Implementieren nichts mehr improvisieren — alle Schnittstellen, Datenmodelle, Sicherheits-Aspekte, Aufgaben und Risiken stehen vorab fest.

**Ausgangsschmerz:** Claude programmiert "on the flow", ohne vorher Komplexität, Backend-Anforderungen oder Modul-Abhängigkeiten zu kennen. Folge: Crashes, Refactoring, Debugging.

**Lösung:** Adaptiver Konzept-Dialog → strukturierter Maßanzug für die anschließende Implementierung.

---

## Aufruf & Modi

- `/blueprint` — Erstlauf (kompletter Sweep, mittel-streng)
- `/blueprint update` — geführter Update-Dialog (sektionsweise)
- Plus: kontextuelle Updates per natürlicher Sprache
  ("ändere im Blueprint das Datenmodell, Habit braucht jetzt Tags")

---

## Phasen

| Phase  | Strenge | Zweck |
|--------|---------|-------|
| Draft  | mittel  | Schnell zur Richtung. Lücken erlaubt, mit `TBD` markiert. Du siehst, ob die Idee in der Form trägt. |
| Locked | streng  | Vor dem Coden. Alle Sektionen geschlossen, keine `TBD`, bau-reif. Skill läuft alles nochmal durch und fragt was fehlt. |

Status wird im `konzept.json` gehalten und in jedem Markdown-Header sichtbar gemacht.

---

## Input

**Ein einziger Einstieg**, Skill analysiert adaptiv was vorliegt:

1. **Idee** (1–2 Sätze, mündlich/getippt)
2. **Grober Entwurf** (Markdown-Notiz, Stichpunkte)
3. **Bestehender Code** (Repo-Scan)

Skill identifiziert Lücken und stellt **nur die noch offenen Fragen** — kein starrer Fragebogen.

---

## Vor dem Schreiben: Vorschau & Bestätigung

Bevor Dateien geschrieben werden, zeigt der Skill eine **kompakte Vorschau**:

- Liste der Module
- Empfohlener Stack (überschreibbar)
- Hosting-Empfehlung
- Komplexitäts-Gesamt-Score
- Geschätzte Entwicklungsdauer

User bestätigt oder ändert. Erst dann wird `./docs/konzept/` befüllt.

Bei Updates wird **nur der Diff der betroffenen Sektionen** angezeigt — nicht das ganze Konzept.

---

## Output: `./docs/konzept/`

### Pflicht-Dateien

| Datei | Inhalt |
|-------|--------|
| `vision.md` | Idee, Problem, Zielgruppe, Out-of-Scope |
| `architektur.md` | High-Level-Struktur, Stack-Entscheidung mit Begründung |
| `datenbankstruktur.md` | Entities, Felder, Relationen, Indizes |
| `module/<name>.md` | Pro Modul (Details unten) |
| `module-graph.md` | Dependency-Graph + empfohlene Bau-Reihenfolge |
| `aufgaben.md` | Modulweise To-Do-Liste mit Checkboxen, Reihenfolge, Vorbedingungen — Claude trägt Fortschritt ein |
| `risiken.md` | Kritische Stellen, Kopplungs-Warnungen, content-spezifische Restriktionen (z. B. NSFW: Hosting/Payment/Werbung) |
| `hosting-und-tools.md` | Hosting-Empfehlung, Zusatz-Tools (Docker, DB, externe Services) |
| `kosten-und-zeit.md` | Pauschale Kostenschätzung, Entwicklungsdauer, Komplexitäts-Gesamt-Score |
| `sicherheit.md` | Auth-Methode, Eingabevalidierung, OWASP-Checkliste pro Modul, Secrets-Management, Rate Limiting, DSGVO-relevante Daten (welche, wo, wie lange, Löschpfad) |
| `tests-und-qualitaet.md` | Pro Modul: Pflicht-Tests (Unit/Integration/E2E), Coverage-Erwartung, Lint/Format-Setup, **Fehlerbehandlungs-Konvention** (wann throw, wann log+retry, wann fail-fast) |
| `betrieb.md` | Deployment-Pipeline (CI/CD), Logging, Error-Tracking, Health-Checks, Backup-Strategie, **Audit-Log für sensitive Aktionen** (Payment, User-Daten, Admin) |
| `konzept.json` | Alles oben in maschinenlesbarer Form (für spätere Tools, Visualisierung, Validierung) |

### Bedingt (automatisch wenn relevant)

| Datei | Wann |
|-------|------|
| `compliance.md` | Web-App mit User-Daten: Impressum, Datenschutzerklärung, Cookie-Banner, ggf. AGB. Bei Adult-Content: Altersverifikation, JuSchG/JMStV. |
| `migrationen-und-seeds.md` | Sobald eine Datenbank involviert ist: Initialisierung, Seed-Daten, Schema-Migrationen, Rollback-Strategie. |

### Optional (als Sektion in den passenden Dateien, nicht als eigenes Dokument)

- Performance-Budgets (Page-Load < X, API-Response < Y) → in `architektur.md`
- Accessibility-Level (z. B. WCAG AA) → in `architektur.md`
- Browser-/Device-Support → in `architektur.md`
- i18n / Sprachen → in `vision.md` und betroffenen Modulen

---

## Modul-Format (`module/<name>.md`)

Jedes Modul enthält:

1. **Zweck** — was macht das Modul, warum existiert es
2. **Schnittstellen-Vertrag** (Pflicht-Kern!)
   - **Gibt nach außen:** Funktionen mit Signaturen, Events, DB-Tabellen, API-Endpoints
   - **Erwartet von außen:** welche Funktionen/Daten/Events anderer Module gebraucht werden
3. **Interne Funktionen** — Funktionsliste mit kurzer Beschreibung
4. **Komplexität** — S / M / L / XL mit kurzer Begründung
5. **Abhängigkeiten** — andere Module (Pflicht/optional)
6. **Sicherheits-Aspekte** — was an OWASP/DSGVO berührt wird
7. **Pflicht-Tests** — was zwingend getestet werden muss
8. **Logging/Audit** — welche Events erzeugt werden

→ Claude kann ein Modul isoliert bauen, indem er nur dessen Datei + die Verträge der Dependencies liest.

---

## Komplexitäts-Bewertung

Drei Sichten kombiniert:

1. **Pro Modul:** S / M / L / XL mit Begründung (z. B. "L: viele Edge-Cases bei Payment-Refunds, externe API mit eigenwilligem Verhalten")
2. **Globale Risiko-Liste** in `risiken.md`: schwierige technische Stellen, externe Abhängigkeiten, regulatorische Themen, content-spezifische Restriktionen
3. **Gesamt-Score** in `kosten-und-zeit.md`: z. B. "Gesamt: M-L, ca. 4–6 Wochen Vollzeit", aufgeschlüsselt nach Modulen

Faktoren: Anzahl Funktionen, externe Abhängigkeiten, Risiko-Markierungen, Modul-Kopplungen.

---

## Stack-Entscheidung

**Skill empfiehlt pro Projekt** anhand der Anforderungen einen Stack. User kann zustimmen oder überschreiben. Begründung wird in `architektur.md` festgehalten (Was wurde gewählt? Warum? Welche Alternativen wurden verworfen?).

---

## Erweiterungspfad

**Basis:** Web-Apps (Frontend + Backend) — vollständigster Fall.

Spätere Erweiterungen als Varianten oder Untermengen:
- CLI-Tools
- Libraries
- Browser-Extensions
- Mobile-Apps
- Bots

---

## Spezielle Awareness

### Adult-/NSFW-Content

Wenn der Skill erkennt (oder der User angibt), dass das Projekt im Adult-Bereich operiert, müssen folgende Punkte in `risiken.md`, `hosting-und-tools.md` und `compliance.md` automatisch behandelt werden:

- **Werbung:** Standard-Kanäle (Google Ads, Meta) verboten — Alternativen empfehlen
- **Hosting:** Vercel, viele AWS-Regionen, Cloudflare-Workers (je nach ToS) restriktiv — adult-friendly Anbieter empfehlen
- **Payment:** Stripe, PayPal, mainstream BNPL lehnen Adult ab — spezialisierte Anbieter (CCBill, Segpay, Verotel)
- **Legal:** Altersverifikation (UK OSA, DE JuSchG/JMStV, US 2257), DSGVO, Content-Klassifikation

→ Skill fragt früh: "Berührt das Projekt Adult-Content?"

---

## Implementierungs-Hinweise (für die spätere Umsetzung des Skills selbst)

- **Skill-Form:** Standard Claude-Code-Skill (`SKILL.md` mit Anweisungen, optional Helper-Scripts)
- **Erst-Lauf-Erkennung:** Skill prüft ob `./docs/konzept/` existiert → entscheidet zwischen Erstlauf und Update-Dialog
- **JSON-Schema:** `konzept.json` braucht ein Zod- oder JSON-Schema, gegen das beim Locken validiert wird (sonst nicht "bau-reif")
- **Templates:** Markdown-Templates pro Output-Datei mit Platzhaltern, die der Skill befüllt
- **Awareness-Trigger:** einfache Heuristik (Keyword-Liste im Input + explizite Frage), die Adult-/NSFW-Modus aktiviert

---

## Was bewusst NICHT drin ist

- Code-Style-Details (Prettier-Config etc.) — gehört ins Lint-Setup, nicht ins Konzept
- Detaillierte Doku-Strategie — README + JSDoc reichen
- Generische "Best Practices" ohne konkreten Modul-Bezug — Claude kennt die

---

## Nächste Schritte

1. Frische Claude-Code-Session öffnen
2. Diesem Konzept folgen, um den eigentlichen Skill `/blueprint` zu bauen
3. An einem echten Projekt testen (z. B. Shepperwoki-Marketplace)
4. Iterieren: zweite Stack-Variante, weitere Projekt-Typen (CLI, Mobile)
