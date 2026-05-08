> **Phase:** {{phase}} · **Stand:** {{stand}}

# Betrieb

## Deployment-Pipeline

- CI: {{ci}}  <!-- GitHub Actions, GitLab CI, eigener Runner -->
- Build: {{build}}
- Tests in CI: {{testsCi}}
- Deploy-Trigger: {{deployTrigger}}  <!-- Push to main, Manual, Tag-basiert -->
- Umgebungen: {{umgebungen}}  <!-- dev / staging / prod -->
- Rollback-Strategie: {{rollback}}

## Distribution & Store-Submission
<!-- Pflicht bei mobile-* / desktop / browser-ext. Bei web/library entfernen. -->

### Mobile
- Apple App-Store: TestFlight-Setup, Review-Vorlauf 1–7 Tage, Privacy Manifest, App Privacy Labels
- Google Play: Internal Testing → Closed → Open → Production, Privacy Labels
- OTA-Updates: {{ota}}  <!-- Expo Updates, CodePush -->

### Desktop
- macOS: Notarization, Gatekeeper, DMG-Build
- Windows: Authenticode-Sign, MSIX/MSI
- Linux: AppImage / deb / rpm / Flatpak / Snap
- Auto-Update-Channel: {{autoUpdateChannel}}

### Browser-Extension
- Chrome Web Store, Firefox Add-ons, Edge Add-ons — pro Browser separates Review

## Logging

- Anwendungs-Logs: {{appLogs}}  <!-- Pino, Winston, structlog, zap -->
- Aggregation: {{logAggregation}}  <!-- Better Stack, Axiom, Loki -->
- Retention: {{logRetention}}
- Strukturiert / JSON: {{strukturiert}}

## Error-Tracking

- Tool: {{errorTracking}}  <!-- Sentry, Bugsnag, Rollbar -->
- Alerting: {{errorAlerting}}

## Health-Checks

- Liveness: {{liveness}}
- Readiness: {{readiness}}
- Externer Uptime-Check: {{uptime}}  <!-- Better Stack, UptimeRobot, Pingdom -->

## Backup-Strategie

- Was: {{backupWas}}
- Frequenz: {{backupFrequenz}}
- Wo: {{backupWo}}  <!-- separate Region, separater Anbieter -->
- Retention: {{backupRetention}}
- Restore-Test-Frequenz: {{restoreTestFrequenz}}

## Audit-Log (sensitive Aktionen)

| Aktion | Wer logt | Wohin | Wer darf lesen | Retention |
|--------|----------|-------|----------------|-----------|
| {{aktion}} | {{wer}} | {{wohin}} | {{leser}} | {{retention}} |

<!-- Pflicht-Einträge: Payment-Operationen, User-Datenänderungen, Admin-Aktionen, Login-Erfolge/Fehlschläge -->

## Monitoring / Metriken

- APM: {{apm}}
- Custom-Metriken: {{customMetriken}}
- Dashboards: {{dashboards}}

## On-Call / Eskalation

- {{oncall}}  <!-- Wer wird wann gerufen? Pager, Slack, Email -->
