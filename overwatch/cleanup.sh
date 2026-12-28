#!/usr/bin/env bash
set -euo pipefail
export TZ=America/Denver
export PYTHONDONTWRITEBYTECODE=1
HERE="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
exec python3 "$HERE/cleanup.py" "$@"
