#!/usr/bin/env bash
# Install (symlink) the blueprint skill into ~/.claude/skills/blueprint
# - Symlink ist re-run-safe (entfernt vorhandenes Ziel).
# - Installiert ajv + ajv-formats lokal im Skill, damit Validation autark läuft.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_SRC="$(cd "$SCRIPT_DIR/.." && pwd)"
TARGET_DIR="$HOME/.claude/skills"
TARGET="$TARGET_DIR/blueprint"

# 1. Dependencies installieren (ajv + ajv-formats für validate.mjs)
if [ ! -d "$SKILL_SRC/node_modules" ]; then
  echo "→ npm install im Skill-Ordner (für Schema-Validation)"
  (cd "$SKILL_SRC" && npm install --silent)
else
  echo "✓ Skill-Dependencies bereits installiert"
fi

# 2. Symlink in ~/.claude/skills/
mkdir -p "$TARGET_DIR"

if [ -e "$TARGET" ] || [ -L "$TARGET" ]; then
  echo "→ entferne bestehenden $TARGET"
  rm -rf "$TARGET"
fi

ln -s "$SKILL_SRC" "$TARGET"
echo "✓ Skill installiert: $TARGET → $SKILL_SRC"
echo ""
echo "Test:  in einer neuen Claude-Code-Session  →  /blueprint"
