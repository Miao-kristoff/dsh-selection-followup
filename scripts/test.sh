#!/bin/sh
# Run the plugin's logic checks with the Node runtime bundled in DSH.
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
NODE="${NODE:-}"
if [ -z "$NODE" ]; then
  for candidate in \
    "/Applications/DeepSeek Harness.app/Contents/Resources/runtime/primary-runtime/dependencies/node/bin/node" \
    "$(command -v node || true)"; do
    if [ -n "$candidate" ] && [ -x "$candidate" ]; then NODE="$candidate"; break; fi
  done
fi
if [ -z "$NODE" ]; then
  echo "找不到 Node，可设置 NODE=/path/to/node 后重试" >&2
  exit 1
fi
exec "$NODE" "$ROOT/test/run.mjs"
