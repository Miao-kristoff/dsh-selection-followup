#!/bin/sh
# Publish the plugin and/or the bundle with the Node/pnpm bundled in DSH.
# Usage: scripts/publish.sh [all|plugin|bundle] [extra pnpm args...]
# Requires an npm auth token in ~/.npmrc (never the account password).
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TARGET="${1:-all}"
shift 2>/dev/null || true

find_node() {
  for candidate in \
    "${NODE:-}" \
    "/Applications/DeepSeek Harness.app/Contents/Resources/runtime/primary-runtime/dependencies/node/bin/node" \
    "$(command -v node || true)"; do
    if [ -n "$candidate" ] && [ -x "$candidate" ]; then printf '%s' "$candidate"; return 0; fi
  done
  return 1
}

find_pnpm() {
  for candidate in \
    "${PNPM:-}" \
    "/Applications/DeepSeek Harness.app/Contents/Resources/runtime/primary-runtime/dependencies/pnpm/bin/pnpm.mjs"; do
    if [ -n "$candidate" ] && [ -f "$candidate" ]; then printf '%s' "$candidate"; return 0; fi
  done
  return 1
}

NODE_BIN="$(find_node)" || { echo "找不到 Node，可设置 NODE=/path/to/node" >&2; exit 1; }
PNPM_JS="$(find_pnpm)" || { echo "找不到 pnpm，可设置 PNPM=/path/to/pnpm.mjs" >&2; exit 1; }

PLUGIN_DIR="$ROOT"
BUNDLE_DIR="$(cd "$ROOT/../dsh-selection-followup-bundle" && pwd)"

publish_one() {
  dir="$1"
  echo "==> pnpm publish $dir"
  ( cd "$dir" && "$NODE_BIN" "$PNPM_JS" publish --access public --no-git-checks "$@" )
}

case "$TARGET" in
  plugin) publish_one "$PLUGIN_DIR" "$@" ;;
  bundle) publish_one "$BUNDLE_DIR" "$@" ;;
  all)
    publish_one "$PLUGIN_DIR" "$@"
    publish_one "$BUNDLE_DIR" "$@"
    ;;
  *)
    echo "usage: scripts/publish.sh [all|plugin|bundle] [extra pnpm args]" >&2
    exit 1
    ;;
esac
