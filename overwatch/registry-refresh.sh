#!/usr/bin/env bash
set -euo pipefail
export TZ=America/Denver
export PYTHONDONTWRITEBYTECODE=1
python3 - <<'PY'
import os, json, subprocess
from datetime import datetime
from zoneinfo import ZoneInfo

root = os.environ.get("OVERWATCH_ROOT", "/workspace")
status = os.path.join(root, "overwatch", "status")
os.makedirs(status, exist_ok=True)

r = subprocess.run(["git", "-C", root, "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
                   stdout=subprocess.PIPE, check=True)
eligible = set(os.fsdecode(x) for x in r.stdout.split(b"\0") if x)
entries = {}
loose = {"files": 0, "bytes": 0, "backup_files": 0, "backup_bytes": 0}

def repo(p):
    return os.path.lexists(os.path.join(p, ".git")) or (
        os.path.isfile(os.path.join(p, "HEAD")) and
        os.path.isdir(os.path.join(p, "objects")) and
        os.path.isdir(os.path.join(p, "refs")))

for name in sorted(os.listdir(root)):
    if name == ".git":
        continue
    p = os.path.join(root, name)
    if os.path.islink(p):
        continue
    if os.path.isfile(p):
        size = os.path.getsize(p)
        loose["files"] += 1
        loose["bytes"] += size
        if name in eligible:
            loose["backup_files"] += 1
            loose["backup_bytes"] += size
        continue
    if not os.path.isdir(p):
        continue
    e = {"files": 0, "bytes": 0, "backup_files": 0, "backup_bytes": 0,
         "nested_git_repos": [], "latest_modified": 0}
    for dp, dns, fns in os.walk(p, followlinks=False):
        dns[:] = [d for d in dns if d != ".git" and not os.path.islink(os.path.join(dp, d))]
        if repo(dp):
            e["nested_git_repos"].append(os.path.relpath(dp, root))
        for f in fns:
            fp = os.path.join(dp, f)
            try:
                if os.path.islink(fp):
                    continue
                st = os.stat(fp)
            except OSError:
                continue
            rel = os.path.relpath(fp, root)
            if rel.startswith("overwatch/status/"):
                continue
            e["files"] += 1
            e["bytes"] += st.st_size
            e["latest_modified"] = max(e["latest_modified"], int(st.st_mtime))
            if rel in eligible:
                e["backup_files"] += 1
                e["backup_bytes"] += st.st_size
    if e["latest_modified"]:
        e["latest_modified"] = datetime.fromtimestamp(e["latest_modified"], ZoneInfo("America/Denver")).isoformat()
    else:
        e["latest_modified"] = None
    entries[name] = e

data = {
    "generated_at": datetime.now(ZoneInfo("America/Denver")).isoformat(timespec="seconds"),
    "workspace": root,
    "loose_root_files": loose,
    "directories": entries,
}
with open(os.path.join(status, "registry.json"), "w") as f:
    json.dump(data, f, indent=2, sort_keys=True)
    f.write("\n")

lines = [
    "# Workspace registry", "",
    f"Updated: {data['generated_at']}", "",
    f"Loose root files: {loose['files']} ({loose['bytes']/1e6:.1f} MB)", "",
    "| Directory | Files | Size (MB) | Backup files | Backup size (MB) | Nested git repos |",
    "|---|---:|---:|---:|---:|---|",
]
for name, e in sorted(entries.items(), key=lambda kv: -kv[1]["bytes"]):
    lines.append(f"| {name.replace('|', '/')} | {e['files']} | {e['bytes']/1e6:.1f} | {e['backup_files']} | {e['backup_bytes']/1e6:.1f} | {', '.join(e['nested_git_repos'])} |")
with open(os.path.join(status, "registry.md"), "w") as f:
    f.write("\n".join(lines) + "\n")
PY
