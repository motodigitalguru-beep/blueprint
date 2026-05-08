# Agent-Prompt: adult-compliance-check

**Subagent-Type:** `general-purpose` (braucht WebSearch und WebFetch)
**Wann nutzen:** Sobald `awareness.adult: true` und vor dem Schreiben der Sektionen Hosting, Payment, Werbung, Compliance.
**Was zurückgeliefert wird:** aktuelle Anbieter-Matrix unter 350 Wörtern.

---

## Aufruf-Schema

```
Agent({
  description: "Adult-Compliance-Check für Hosting/Payment/Werbung",
  subagent_type: "general-purpose",
  prompt: "<unten eingesetzter Prompt>"
})
```

---

## Prompt-Template

> Du recherchierst aktuelle Restriktionen und nutzbare Anbieter für ein Adult-/NSFW-Web-Projekt. Dein Ergebnis wird Teil eines Konzept-Bauplans, also muss es **konkret und aktuell** sein, nicht generisch.
>
> **Wichtig:** Dieses Wissen veraltet schnell. Nutze WebSearch für Stand 2025/2026. Verlasse dich nicht auf dein Trainings-Wissen, wenn es um konkrete Policies geht.
>
> **Projekt-Kontext:**
> - Land/Region des Betreibers: `<HIER LAND EINFÜGEN>`
> - Zielgruppe-Region: `<HIER REGIONEN EINFÜGEN>`
> - Inhalts-Typ: `<text-only / bilder / video / live-streaming / user-generated>`
> - Kommerzielles Modell: `<abos / einmal-zahlungen / werbe-finanziert / mischung>`
>
> **Recherchiere und liefere — pro Kategorie 2–4 Anbieter, jeweils mit 1-Satz-Begründung warum (oder warum nicht):**
>
> ### 1. Hosting
> - **Empfohlen:** <Anbieter-Liste mit Stärken>
> - **Verboten/Risikoreich:** <Anbieter, die Adult-Content laut aktueller ToS sperren oder oft sperren>
>
> ### 2. Payment-Processing
> - **Empfohlen:** <Anbieter, die Adult akzeptieren — mit Hinweis auf Setup-Hürden, Reserve-Höhe, Chargeback-Rate-Limits>
> - **Verboten:** <Stripe, PayPal, Klarna etc. — kurz die aktuelle Position>
>
> ### 3. Werbung (eingehend)
> - **Empfohlen:** <Adult-Werbenetzwerke, falls Werbe-finanziert>
> - **Verboten:** <Google AdSense, Meta Audience Network etc.>
>
> ### 4. Werbung (ausgehend) — wo darf das Projekt selbst werben?
> - **Möglich:** <Plattformen, die Adult zulassen>
> - **Verboten:** <Mainstream — Google Ads, Meta, TikTok, Reddit (Restriktionen)>
>
> ### 5. Rechtliche Pflichten
> - **Altersverifikation:** Was ist in der Region des Betreibers/der Zielgruppe Pflicht? (UK Online Safety Act, DE JuSchG/JMStV, US 2257-Records, EU-DSA, US-Bundesstaaten mit AV-Pflicht)
> - **Content-Klassifikation/Moderation:** welche Verpflichtungen?
> - **DSGVO-Spezifika:** wenn EU-User, was kommt zusätzlich zu normalem DSGVO?
>
> ### 6. Risiko-Highlights
> 2–3 Sätze: was ist gerade im Umbruch, was sollte das Konzept als Risiko-Eintrag aufnehmen?
>
> **Format-Disziplin:** Genau die Sektionen oben, in der Reihenfolge. Keine Marketing-Sprache. Wenn du etwas nicht sicher recherchieren konntest, schreibe "unklar, prüfen mit Anbieter direkt".

---

## Wie der Skill das Ergebnis nutzt

- **Hosting** → in `hosting-und-tools.md`, Empfehlungen oben, Verbote als Warnung darunter.
- **Payment** → in `architektur.md` (Stack-Sektion) **und** als Risiko in `risiken.md`.
- **Werbung** → in `betrieb.md` (Akquise-Kanäle) **und** in `risiken.md`.
- **Rechtliche Pflichten** → in `compliance.md` (Pflicht-Datei bei Adult).
- **Risiko-Highlights** → direkt in `risiken.md`, oben.

**Wenn der User trotzdem einen verbotenen Anbieter im Konzept will:** harter Hinweis, dann frage explizit ob er das in Kauf nimmt. Bei "ja" → in `risiken.md` als bewusst akzeptiertes Top-Risiko festhalten, mit konkretem Failure-Mode.
