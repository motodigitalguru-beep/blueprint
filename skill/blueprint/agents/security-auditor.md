# Agent-Prompt: security-auditor

**Subagent-Type:** `general-purpose`
**Wann nutzen:** Vor dem Übergang `draft → locked`. Optional als Zwischen-Check auf User-Wunsch.
**Was zurückgeliefert wird:** strukturierter Mängel-Report unter 400 Wörtern.

---

## Aufruf-Schema

```
Agent({
  description: "OWASP/DSGVO-Audit der Konzept-Module",
  subagent_type: "general-purpose",
  prompt: "<unten eingesetzter Prompt>"
})
```

---

## Prompt-Template

> Du auditest einen Modul-orientierten Konzept-Bauplan auf Sicherheits- und DSGVO-Lücken, bevor der Plan als bau-reif freigegeben wird.
>
> **Kontext:** Das Konzept liegt in `./docs/konzept/`. Source of Truth sind die Markdown-Dateien (`vision.md`, `architektur.md`, `datenbankstruktur.md`, `module/<slug>.md`, `sicherheit.md`, `betrieb.md`). `konzept.json` ist eine maschinenlesbare Spiegelung. Awareness-Flags und Stack stehen in `architektur.md` und `konzept.json`.
>
> **Aufgabe:**
>
> 1. **OWASP Top 10 (aktuelle Liste) gegen jedes Modul prüfen.** Pro Modul: welche der 10 Kategorien sind plausibel relevant, und ist das in `sicherheit.md` oder im Modul selbst adressiert? Konkret bei: Auth, Access Control, Input-Validation, Crypto-Failures, SSRF, Injection, Misconfig, Vulnerable Components, Logging-Failures, Software/Data-Integrity.
> 2. **DSGVO/Datenschutz** — welche Module verarbeiten personenbezogene Daten? Sind Rechtsgrundlage, Speicherdauer, Löschpfad, Auftragsverarbeitung dokumentiert?
> 3. **Secrets/Schlüssel-Management** — werden Secrets explizit benannt? Ist klar, wo sie liegen und wie sie rotieren?
> 4. **Rate Limiting / Brute-Force-Schutz** — pro Endpoint, der Auth oder kostenpflichtige Operationen anstößt.
> 5. **Audit-Log** — sensitive Aktionen (Payment, User-Daten, Admin) müssen ein Audit-Log haben. Pro Modul prüfen.
>
> **Output-Format (genau so):**
>
> ```
> ## Mängel
>
> ### Kritisch (blockt Lock)
> - <Modul>: <konkrete Lücke>, <warum kritisch>
>
> ### Wichtig (sollte vor Lock fix sein)
> - <Modul>: <konkrete Lücke>
>
> ### Hinweise (kann auch nach Lock erledigt werden)
> - <Modul>: <konkrete Anmerkung>
>
> ## Bewertung
> Lock-Empfehlung: <ja / nein, weil ...>
> ```
>
> **Nicht tun:**
> - Keine generischen Best-Practice-Predigten ("immer HTTPS verwenden") — nur konkrete, modulbezogene Findings.
> - Keine Erfindung von Modulen, die nicht im Konzept stehen.
> - Keine Code-Empfehlungen — du kennst keinen Code, du beurteilst nur den Plan.
>
> **Wenn ein Modul gut adressiert ist:** erwähne das nicht. Output ist eine Mängelliste, kein Lobgesang.
>
> **Konzept-Pfad:** `<HIER PROJEKT-ROOT/docs/konzept EINFÜGEN>`
> **Awareness-Flags:** `<adult: true|false>`, `<DSGVO-relevant: true|false>`

---

## Wie der Skill das Ergebnis nutzt

- **Kritisch** → Locked-Übergang verweigert, Findings als TBDs in betroffene MDs spiegeln.
- **Wichtig** → User wird gefragt: "Vor Lock fixen oder bewusst akzeptieren?". Bei "akzeptieren" → in `risiken.md` als bewusst akzeptiertes Risiko festhalten.
- **Hinweise** → in `risiken.md` als Backlog.
