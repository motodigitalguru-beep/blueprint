#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_DIR="$ROOT_DIR/ki-tresor"
OUT_DIR="$ROOT_DIR/dist/ki-tresor"

mkdir -p "$OUT_DIR"

cd "$APP_DIR"
go test ./...
go build -o "$OUT_DIR/ki-tresor" ./cmd/ki-tresor

cat <<EOF
KI-Tresor built successfully:
  $OUT_DIR/ki-tresor

Try it:
  $OUT_DIR/ki-tresor init
  $OUT_DIR/ki-tresor add
  $OUT_DIR/ki-tresor list
EOF
