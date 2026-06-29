# KI-Tresor CLI Prototype

KI-Tresor is a local prototype vault for AI-assisted work. It stores secrets encrypted on the user's machine and gates secret use through explicit local approval.

The prototype does not print stored passwords or API keys. Secrets are only passed to a child process after approval.

## Planned MVP Commands

```text
ki-tresor init
ki-tresor add
ki-tresor list
ki-tresor request plesk-kunde-a --purpose "Deployment vorbereiten"
ki-tresor run plesk-kunde-a --purpose "Deployment vorbereiten" -- ./deploy-script
ki-tresor audit
```

## Security Boundary

The prototype does not reveal secrets through `list`, `request`, or `audit`.

The `run` command passes the selected secret to a child process through environment variables:

```text
KI_TRESOR_ENTRY_ID
KI_TRESOR_ENTRY_NAME
KI_TRESOR_USERNAME
KI_TRESOR_SECRET
KI_TRESOR_URL
```

Only run trusted commands. A command can still print the secret if it is designed to do so. Later versions should add stricter command policies and redacted output filtering.

## Build

From the repository root:

```bash
./scripts/build-ki-tresor.sh
```

Or from this directory:

```bash
go build -o ki-tresor ./cmd/ki-tresor
```

Cross-platform builds can be produced with `GOOS` and `GOARCH`, for example:

```bash
GOOS=windows GOARCH=amd64 go build -o ki-tresor.exe ./cmd/ki-tresor
GOOS=darwin GOARCH=arm64 go build -o ki-tresor-macos-arm64 ./cmd/ki-tresor
GOOS=linux GOARCH=amd64 go build -o ki-tresor-linux-amd64 ./cmd/ki-tresor
```
