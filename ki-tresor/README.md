# KI-Tresor CLI Prototype

KI-Tresor is a local prototype vault for AI-assisted work. It stores secrets encrypted on the user's machine and gates secret use through explicit local approval.

The prototype does not print stored passwords or API keys. Secrets are only passed to a child process after approval.

## Planned MVP Commands

```text
ki-tresor init
ki-tresor add
ki-tresor list
ki-tresor request "Plesk Kunde A" --purpose "Deployment vorbereiten"
ki-tresor run "Plesk Kunde A" --purpose "Deployment vorbereiten" -- ./deploy-script
ki-tresor audit
```
