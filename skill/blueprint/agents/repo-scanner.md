# Agent-Prompt: repo-scanner

**Subagent-Type:** `Explore`
**Wann nutzen:** Beim Erstlauf, wenn ein nicht-triviales Repo vorliegt und Manual-Scan zu viele Tool-Calls braucht.
**Was zurückgeliefert wird:** strukturierte Zusammenfassung in unter 250 Wörtern.

---

## Aufruf-Schema

```
Agent({
  description: "Repo-Scan für Konzept-Erstellung",
  subagent_type: "Explore",
  prompt: "<unten eingesetzter Prompt>"
})
```

---

## Prompt-Template

> Du scannst das aktuelle Repository, um Input für einen Konzept-Bauplan zu liefern.
>
> **Kontext:** Das Konzept-Tool `/blueprint` baut einen modulorientierten Plan für eine Web-App. Für den Erstlauf braucht es eine strukturierte Übersicht über das, was schon im Repo liegt — damit der Skill die richtigen Fragen stellt und nicht ableitet, was er ableiten kann.
>
> **Liefere in unter 250 Wörtern:**
>
> 1. **Tech-Stack** (Sprachen, Framework-Hinweise, Build-Tool, Test-Setup) — nur wenn klar erkennbar.
> 2. **Vorhandene Module/Struktur** — Top-Level-Verzeichnisse mit 1-Satz-Funktion, falls aus Code/README ableitbar.
> 3. **Datenbank-Hinweise** — ORM-Imports, Migration-Ordner, Schema-Files, ENV-Hinweise. "keine erkannt" ist eine valide Antwort.
> 4. **Auth-Hinweise** — Auth-Bibliotheken, Session-Handling, Provider-Konfig.
> 5. **Externe Services** — gefundene API-Keys/SDKs (Stripe, Resend, AWS, etc.) — nur Namen, keine Werte.
> 6. **Open Loose Ends** — was im Repo unfertig oder widersprüchlich aussieht (z. B. zwei DB-Konfigs, README erwähnt Feature, das nicht im Code steht).
>
> **Nicht tun:**
> - Kein vollständiger Datei-Index.
> - Keine Code-Qualitäts-Bewertung.
> - Keine Architektur-Empfehlung.
> - Nichts erfinden — wenn unklar, schreibe "unklar".
>
> **Suchstrategie:** README, package.json/pyproject.toml/Cargo.toml/go.mod, Top-Level-Dirs, .env.example, Konfig-Dateien (`*.config.*`), Migrations-Ordner. Keine Tiefen-Analyse einzelner Source-Files.
>
> **Repo-Pfad:** `<HIER PROJEKT-ROOT EINFÜGEN>`

---

## Wie der Skill das Ergebnis nutzt

- Trägt erkannten Stack in `architektur.md` ein, markiert als `proposed: true` falls User noch nicht bestätigt hat.
- Trägt erkannte Module in `module/` ein als Skelett-Files (Phase = `draft`).
- Trägt externe Services in `hosting-und-tools.md`.
- Open Loose Ends fließen in die adaptive Fragerunde — Skill fragt User explizit, was davon im Konzept landen soll.
