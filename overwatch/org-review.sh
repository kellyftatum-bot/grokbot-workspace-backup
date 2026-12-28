#!/usr/bin/env bash
set -euo pipefail
export TZ=America/Denver
export PYTHONDONTWRITEBYTECODE=1
HERE="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
"$HERE/registry-refresh.sh"
DRY="$("$HERE/cleanup.sh" --dry-run)"
export DRY
python3 - <<'PY'
import os, json, subprocess
from datetime import datetime
from zoneinfo import ZoneInfo
root = os.environ.get("OVERWATCH_ROOT", "/workspace")
status = os.path.join(root, "overwatch", "status")
with open(os.path.join(status, "registry.json")) as f:
    d = json.load(f)

def git(*args):
    r = subprocess.run(["git", "-C", root, *args], text=True, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
    return r.stdout.strip()

dry = os.environ["DRY"].splitlines()
park = sum(x.startswith("[dry run] park:") for x in dry)
archive = sum(x.startswith("[dry run] archive:") for x in dry)
delete = sum(x.startswith("[dry run] delete") for x in dry)
dirs = d["directories"]
lines = [
 "# Weekly workspace organization review", "",
 f"Generated: {datetime.now(ZoneInfo('America/Denver')).isoformat(timespec='seconds')}", "",
 f"- Loose root files: {d['loose_root_files']['files']}",
 f"- Directories: {len(dirs)}",
 f"- Next cleanup would park {park}, archive {archive}, and delete {delete} expired archived files.",
 f"- Last backup commit: {git('log', '-1', '--format=%h %s') or 'none'}",
 f"- Unpushed commits: {git('rev-list', '--count', 'origin/main..HEAD') or 'unknown'}",
 "", "## Largest directories", ""
]
for name, e in sorted(dirs.items(), key=lambda kv: -kv[1]["bytes"])[:10]:
 lines.append(f"- {name}: {e['bytes']/1e6:.1f} MB, {e['files']} files")
lines += ["", "This review does not move or delete workspace files.", ""]
with open(os.path.join(status, "org-review.md"), "w") as f:
 f.write("\n".join(lines))
print("\n".join(lines))
PY
