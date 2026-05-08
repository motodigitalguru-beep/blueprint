> **Phase:** {{phase}} · **Stand:** {{stand}}

# Tests & Qualität

## Test-Pyramide pro Modul

| Modul | Unit | Integration | E2E | Anmerkung |
|-------|------|-------------|-----|-----------|
| {{modul}} | {{unitPflicht}} | {{integrationPflicht}} | {{e2ePflicht}} | {{anmerkung}} |

## Coverage-Erwartung

- Gesamt: {{coverageGesamt}}
- Module mit hohem Risiko (Payment, Auth): {{coverageHighRisk}}

## Lint / Format / Typing

- Lint: {{lint}}
- Format: {{format}}
- Typing: {{typing}}

## Fehlerbehandlungs-Konvention

> Wann throw, wann log+retry, wann fail-fast. Konsistenz schlägt Vielfalt.

| Situation | Verhalten |
|-----------|-----------|
| User-Input ungültig | {{userInputFehler}}  <!-- z. B. "throw ValidationError, wird vom Framework in 400 übersetzt" --> |
| Externe API down | {{externeApiFehler}}  <!-- "1× retry mit exponential backoff, dann fail-fast in eigene Fehlerklasse" --> |
| DB-Constraint-Verletzung | {{dbConstraint}} |
| Unerwarteter Zustand | {{unerwartet}}  <!-- "throw + Sentry-Event + 500" --> |
| Hintergrund-Job fehlschlagen | {{job}} |

## Plattform-spezifisches Testen

<!-- Ergänze nach Plattform: -->

### Mobile
- Geräte-/OS-Matrix: {{geraeteMatrix}}
- Snapshot-Tests: {{snapshots}}
- Detox / Maestro für E2E: {{mobileE2e}}

### Desktop
- OS-Matrix: {{osMatrix}}
- Auto-Update-Test: {{autoUpdateTest}}

### Browser-Extension
- Browser-Matrix: {{browserMatrix}}

## Performance-Tests
{{performanceTests}}  <!-- k6, Lighthouse-CI, Custom -->

## Accessibility-Tests
{{a11yTests}}  <!-- axe-core in CI, manuelle Stichproben -->

## CI-Pipeline
Verweis auf `betrieb.md`.
