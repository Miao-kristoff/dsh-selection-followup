#!/bin/sh
# Copy the plugin into the DSH profiles that have it installed.
# Usage: scripts/sync.sh [profile ...]   (default: desktop test-sf test-web)
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PROFILES="${*:-desktop test-sf test-web}"
for profile in $PROFILES; do
  target="$HOME/.dsh/profiles/$profile/node_modules/dsh-selection-followup"
  if [ ! -d "$target" ]; then
    echo "skip $profile (未安装)"
    continue
  fi
  for file in lib/client.js lib/index.js package.json; do
    if cmp -s "$ROOT/$file" "$target/$file"; then :; else cp "$ROOT/$file" "$target/$file"; fi
  done
  echo "synced $profile"
done
