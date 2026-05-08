> **Phase:** {{phase}} · **Stand:** {{stand}}

# Hosting & Tools

## Hosting-Empfehlung

| Schicht | Anbieter | Begründung |
|---------|----------|------------|
| Frontend | {{hosting.frontend}} | {{begruendungFE}} |
| Backend | {{hosting.backend}} | {{begruendungBE}} |
| Datenbank | {{hosting.datenbank}} | {{begruendungDB}} |
| Object Storage | {{hosting.storage}} | {{begruendungStorage}} |
| Mail | {{hosting.mail}} | {{begruendungMail}} |

## Distribution (plattform-spezifisch)

<!-- Bei mobile-* / desktop / browser-ext Pflicht. -->

- App-Store: {{distribution.appStore}}
- Play-Store: {{distribution.playStore}}
- Web-Store (Chrome/Firefox): {{distribution.webStore}}
- Direktes Sideload / TestFlight: {{distribution.sideload}}
- npm / brew / cargo / pypi: {{distribution.packageRegistry}}

## Externe Services (kostenpflichtig)

| Service | Zweck | Kosten | Notiz |
|---------|-------|--------|-------|
| {{service}} | {{zweck}} | {{kosten}} | {{notiz}} |

## Lokale Tools / Dev-Setup

- Container-Runtime: {{devContainer}}  <!-- Docker, Podman, Devbox -->
- DB-Lokal: {{devDb}}
- Migrations-Tool: {{migrationTool}}
- E2E-Runner: {{e2eRunner}}

## Restriktionen / Verbote
<!-- Bei Adult oder anderen sensitiven Bereichen: explizite Verbots-Liste -->

{{verbote}}
