#!/usr/bin/env bash
set -euo pipefail
WORKBENCH_ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
NODE="${WORKBENCH_NODE:-node}"
export PATH="$(dirname -- "$NODE"):$PATH"
export DSH_HOME="$WORKBENCH_ROOT/.dsh-painting-workbench"
export TMPDIR="$DSH_HOME/tmp"
export XDG_CACHE_HOME="$DSH_HOME/cache"
mkdir -p "$TMPDIR" "$XDG_CACHE_HOME" "$WORKBENCH_ROOT/logs"
cd "$WORKBENCH_ROOT"
exec "$NODE" --import tsx/esm apps/cli/src/bin.ts web --host 127.0.0.1 --port 3080 --no-open "$@"
