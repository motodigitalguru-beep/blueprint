> **Phase:** {{phase}} · **Stand:** {{stand}}

# Architektur

## Plattform

**Primär:** {{plattform.primary}}
**Sekundär:** {{plattform.secondary}}

### Begründung
{{plattform.begruendung}}

### Konsequenzen für Architektur
- API-Modell: {{apiModell}}  <!-- "API-first (REST/GraphQL/RPC)" oder "server-rendered" -->
- Auth-Transport: {{authTransport}}  <!-- Cookie / Bearer-Token / OAuth-Flow -->
- Distribution: {{distribution}}  <!-- Web / App-Store / Direct-Download / npm / brew -->
- Update-Modell: {{updateModell}}  <!-- Continuous Deploy / OTA / Store-Review / Auto-Update -->

### Plattform-Detail
<!-- Nur die zur Plattform passende Sektion ausfüllen, andere entfernen -->

#### Mobile (falls mobile-*)
- Framework: {{mobile.framework}}
- iOS-Target: {{mobile.iosTarget}}
- Android-Target: {{mobile.androidTarget}}
- OTA-Updates: {{mobile.otaUpdates}}
- Push-Notifications: {{mobile.pushNotifications}}

#### Desktop (falls desktop)
- Framework: {{desktop.framework}}
- Targets: {{desktop.targets}}
- Code-Signing: {{desktop.codeSigning}}
- Auto-Update: {{desktop.autoUpdate}}

#### Browser-Extension (falls browser-ext)
- Manifest: {{browserExt.manifestVersion}}
- Browser: {{browserExt.browsers}}

#### Bot (falls bot)
- Plattformen: {{bot.platforms}}
- Interaktionsmodell: {{bot.interactionModel}}

---

## High-Level-Struktur
Kurze Beschreibung der Gesamt-Architektur (Frontend / Backend / DB / externe Services). 5–10 Zeilen.

{{highLevel}}

## Stack-Entscheidung

| Schicht | Wahl | Begründung |
|---------|------|------------|
| Frontend | {{stack.frontend}} | {{begruendungFrontend}} |
| Backend | {{stack.backend}} | {{begruendungBackend}} |
| Datenbank | {{stack.database}} | {{begruendungDatabase}} |
| Auth | {{stack.auth}} | {{begruendungAuth}} |
| Andere | {{stack.andere}} | {{begruendungAndere}} |

### Verworfene Alternativen
{{verworfeneAlternativen}}

## Performance-Budgets
- Page Load (LCP): {{performance.pageLoad}}
- API Response (P95): {{performance.apiResponse}}
- Weitere: {{performance.weiteres}}

## Accessibility
{{a11y}}

## Browser-/Device-Support
{{browserSupport}}
