#!/bin/sh
# Copy the plugin into profiles that already have it installed.
# Handles both the old unscoped dev link and the published scoped package.
# Usage: scripts/sync.sh [profile ...]   (default: desktop test-sf test-web)
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PROFILES="${*:-desktop test-sf test-web}"
for profile in $PROFILES; do
  found=0
  for target in \
    "$HOME/.dsh/profiles/$profile/node_modules/@nmai_wu/dsh-selection-followup" \
    "$HOME/.dsh/profiles/$profile/node_modules/dsh-selection-followup"; do
    [ -d "$target" ] || continue
    found=1
    for file in lib/client.js lib/index.js package.json; do
      if cmp -s "$ROOT/$file" "$target/$file"; then :; else cp "$ROOT/$file" "$target/$file"; fi
    done
    echo "synced $profile -> $target"
  done
  [ "$found" = 1 ] || echo "skip $profile (未安装)"
done
