#!/usr/bin/env bash
# Back up the live shared workspace to the private GitHub repository.
set -euo pipefail
export TZ=America/Denver
export PYTHONDONTWRITEBYTECODE=1
ROOT="${OVERWATCH_ROOT:-/workspace}"
HERE="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
REPO="kellyftatum-bot/grokbot-workspace-backup"
EXPECTED="https://github.com/$REPO.git"
cd "$ROOT"

exec 9>"$ROOT/overwatch/.lock"
flock 9

as_root() {
  if [ "$(id -u)" -eq 0 ]; then
    "$@"
  else
    sudo -n "$@"
  fi
}

install_package() {
  local pkg="$1"
  echo "Installing missing dependency: $pkg" >&2
  as_root env DEBIAN_FRONTEND=noninteractive apt-get install -y "$pkg" || {
    as_root apt-get update &&
    as_root env DEBIAN_FRONTEND=noninteractive apt-get install -y "$pkg"
  }
}

find_tool() {
  local name="$1" p
  for p in "/usr/local/bin/$name" "/usr/bin/$name"; do
    if [ -x "$p" ]; then
      printf '%s\n' "$p"
      return 0
    fi
  done
  command -v "$name" || return 1
}

RSYNC="$(find_tool rsync || true)"
if [ -z "$RSYNC" ]; then
  install_package rsync
  RSYNC="$(find_tool rsync || true)"
fi
[ -n "$RSYNC" ] || { echo "ERROR: rsync is unavailable." >&2; exit 1; }

GH="$(find_tool gh || true)"
if [ -z "$GH" ]; then
  install_package gh
  GH="$(find_tool gh || true)"
fi
[ -n "$GH" ] || { echo "ERROR: gh is unavailable." >&2; exit 1; }
export PATH="$(dirname "$GH"):$(dirname "$RSYNC"):/usr/local/bin:/usr/bin:/bin:${PATH:-}"

# Point Git at the currently installed gh binary.
for host in github.com gist.github.com; do
  git config --local --replace-all "credential.https://$host.helper" ""
  git config --local --add "credential.https://$host.helper" "!$GH auth git-credential"
done

repair_network() {
  local ts report prefs
  ts="$(find_tool tailscale || true)"
  if [ -z "$ts" ]; then
    echo "Tailscale is not installed; cannot check an exit node." >&2
    return 1
  fi
  report="$("$ts" status 2>&1 || true)"
  printf '%s\n' "$report" >&2
  prefs="$("$ts" debug prefs 2>/dev/null || true)"
  if printf '%s\n' "$prefs" | grep -Eq '"ExitNodeID"[[:space:]]*:[[:space:]]*"[^"]+"|"ExitNodeIP"[[:space:]]*:[[:space:]]*"[^"]+"' ||
     printf '%s\n' "$report" | grep -Eq 'exit node.*(active|offline)|active.*exit node'; then
    echo "Clearing Tailscale exit node and retrying." >&2
    "$ts" set --exit-node= || as_root "$ts" set --exit-node=
    return 0
  fi
  echo "No active Tailscale exit node found." >&2
  return 1
}

is_size_error() {
  printf '%s' "$1" | grep -Eiq 'GH001|GH005|GH008|file size|file.*too large|exceeds.*size|exceeds GitHub.*limit|large files|pack exceeds|push size|HTTP 413|413 Request Entity'
}

is_network_error() {
  printf '%s' "$1" | grep -Eiq 'could not resolve|unable to access|failed to connect|connection|timed out|timeout|network|TLS|SSL|RPC failed|early EOF|unexpected disconnect|no route|dial tcp|error connecting|HTTP 50[234]'
}

visibility=""
if ! visibility="$("$GH" repo view "$REPO" --json visibility --jq .visibility 2>&1)"; then
  if is_network_error "$visibility" && repair_network; then
    visibility="$("$GH" repo view "$REPO" --json visibility --jq .visibility)"
  else
    echo "ERROR: could not verify backup repository: $visibility" >&2
    exit 1
  fi
fi
if [ "$visibility" != "PRIVATE" ]; then
  echo "ERROR: backup repository is not private; refusing to push." >&2
  exit 1
fi

branch="$(git symbolic-ref --short HEAD)"
if [ "$branch" != "main" ]; then
  echo "ERROR: expected branch main, found $branch." >&2
  exit 1
fi
if [ "$(git remote get-url origin)" != "$EXPECTED" ] || [ "$(git remote get-url --push origin)" != "$EXPECTED" ]; then
  echo "ERROR: origin does not point to the expected backup repository." >&2
  exit 1
fi

python3 "$HERE/preflight.py"

# Check rsync before committing. Git itself stores and transfers the backup.
"$RSYNC" --dry-run --archive --exclude='.lock' --exclude='logs/' "$ROOT/overwatch/" "$ROOT/overwatch/" >/dev/null

git add -A -- .

python3 - <<'PY'
import subprocess, sys
r = subprocess.run(["git", "ls-files", "--stage", "-z"], stdout=subprocess.PIPE, check=True)
bad, objects = [], []
for item in r.stdout.split(b"\0"):
    if not item:
        continue
    meta, path = item.split(b"\t", 1)
    mode, oid, stage = meta.decode().split()
    p = path.decode(errors="surrogateescape")
    if mode == "160000":
        bad.append(f"nested repository in index: {p}")
    elif stage != "0":
        bad.append(f"unmerged path: {p}")
    else:
        objects.append((oid, p))
out = subprocess.run(["git", "cat-file", "--batch-check=%(objectname) %(objectsize)"],
                     input="".join(oid + "\n" for oid, _ in objects).encode(),
                     stdout=subprocess.PIPE, check=True).stdout.decode().splitlines()
for (oid, p), line in zip(objects, out):
    parts = line.split()
    if len(parts) != 2 or not parts[1].isdigit():
        bad.append(f"cannot inspect staged file: {p}")
    elif int(parts[1]) > 95_000_000:
        bad.append(f"file over 95 MB: {p}")
if bad:
    print("ERROR:\n" + "\n".join(bad), file=sys.stderr)
    sys.exit(1)
PY

if ! git diff --cached --quiet; then
  git commit -q -m "${1:-Workspace backup $(date '+%Y-%m-%d %H:%M %Z')}"
fi

if ! git rev-parse --verify HEAD >/dev/null 2>&1; then
  echo "ERROR: no commit to push." >&2
  exit 1
fi

push_backup() {
  git push --set-upstream origin HEAD:refs/heads/main 2>&1
}

if output="$(push_backup)"; then
  printf '%s\n' "$output" >&2
else
  printf '%s\n' "$output" >&2
  if is_size_error "$output"; then
    echo "ERROR: GitHub rejected the backup because of size. Add the offending files to .gitignore before retrying." >&2
    exit 2
  elif is_network_error "$output"; then
    repair_network || true
    sleep 2
    if output="$(push_backup)"; then
      printf '%s\n' "$output" >&2
    else
      printf '%s\n' "$output" >&2
      if is_size_error "$output"; then
        echo "ERROR: GitHub rejected the backup because of size." >&2
        exit 2
      fi
      echo "ERROR: backup push failed after retry." >&2
      exit 1
    fi
  else
    echo "ERROR: backup push failed; no force push was attempted." >&2
    exit 1
  fi
fi
