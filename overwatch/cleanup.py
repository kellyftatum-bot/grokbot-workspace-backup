#!/usr/bin/env python3
"""Conservative cleanup of loose root files and shared temporary files."""
import os, sys, time, json, re, stat, fcntl, argparse

ROOT = os.path.abspath(os.environ.get("OVERWATCH_ROOT", "/workspace"))
TEMP = os.path.join(ROOT, "shared", "temp")
ARCHIVE = os.path.join(ROOT, "shared", "archive")
STATE = os.path.join(ROOT, "overwatch", "status", "cleanup-state.json")
ROOT_DAYS = int(os.environ.get("OVERWATCH_ROOT_DAYS", "2"))
TEMP_DAYS = int(os.environ.get("OVERWATCH_TEMP_DAYS", "7"))
ARCHIVE_DAYS = int(os.environ.get("OVERWATCH_ARCHIVE_DAYS", "30"))
DAY = 86400

INSTALLER_EXT = {
 ".exe", ".msi", ".msix", ".dmg", ".iso", ".deb", ".rpm", ".appimage",
 ".pkg", ".apk", ".whl", ".run", ".jar", ".snap", ".flatpak"
}
ARCHIVE_EXT = (".zip", ".tar", ".tar.gz", ".tgz", ".tar.bz2", ".tbz2", ".tar.xz", ".txz", ".7z", ".rar")

def rel(p):
    return os.path.relpath(p, ROOT)

def is_repo(p):
    return os.path.lexists(os.path.join(p, ".git")) or (
        os.path.isfile(os.path.join(p, "HEAD")) and
        os.path.isdir(os.path.join(p, "objects")) and
        os.path.isdir(os.path.join(p, "refs")))

def protected(p):
    name = os.path.basename(p)
    low = name.lower()
    if os.path.islink(p):
        return True
    if name in (".git", ".gitkeep", ".gitignore", ".gitattributes", ".gitmodules"):
        return True
    if os.path.splitext(low)[1] in INSTALLER_EXT:
        return True
    if re.search(r"(^|[-_. ])(install|installer|installation|setup)([-_. ]|$)", low):
        return True
    if low.endswith(ARCHIVE_EXT) and re.search(r"(linux|x64|x86|amd64|arm64|jdk|ghidra|release|binar|dist)", low):
        return True
    try:
        if not stat.S_ISREG(os.lstat(p).st_mode):
            return True
        with open(p, "rb") as f:
            head = f.read(4)
        if head == b"\x7fELF" or head[:2] == b"MZ":
            return True
    except OSError:
        return True
    parent = os.path.dirname(p)
    while os.path.abspath(parent) != ROOT and os.path.abspath(parent).startswith(ROOT + os.sep):
        if is_repo(parent) or os.path.islink(parent):
            return True
        parent = os.path.dirname(parent)
    return False

def safe_dir(p):
    cur = ROOT
    for part in rel(p).split(os.sep):
        cur = os.path.join(cur, part)
        if os.path.islink(cur):
            return False
        if os.path.exists(cur) and (not os.path.isdir(cur) or is_repo(cur)):
            return False
    return True

def walk(base):
    if not os.path.isdir(base) or not safe_dir(base):
        return
    for dp, dns, fns in os.walk(base, followlinks=False):
        dns[:] = [d for d in dns
                  if d != ".git"
                  and not os.path.islink(os.path.join(dp, d))
                  and not is_repo(os.path.join(dp, d))
                  and not os.path.exists(os.path.join(dp, d, "pyvenv.cfg"))]
        for f in sorted(fns):
            p = os.path.join(dp, f)
            if not protected(p):
                yield p

def unique(dest):
    if not os.path.lexists(dest):
        return dest
    base, ext = os.path.splitext(dest)
    i = 1
    while os.path.lexists(f"{base}.{i}{ext}"):
        i += 1
    return f"{base}.{i}{ext}"

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--dry-run", "-n", action="store_true", help="Show planned actions without changing files")
    dry = ap.parse_args().dry_run
    now = time.time()
    lock = None
    if not dry:
        lock = open(os.path.join(ROOT, "overwatch", ".lock"), "a")
        fcntl.flock(lock, fcntl.LOCK_EX)

    state = {}
    if os.path.exists(STATE):
        with open(STATE) as f:
            state = json.load(f)

    actions, failures = [], []

    def age_start(p, archived=False):
        key = rel(p)
        st = os.lstat(p)
        entry = state.get(key)
        if entry and entry.get("inode") == st.st_ino:
            return max(entry["since"], st.st_mtime if st.st_mtime > entry.get("mtime", st.st_mtime) else entry["since"])
        if archived:
            # Unknown archived files begin a new retention period instead of being deleted immediately.
            if not dry:
                state[key] = {"since": now, "inode": st.st_ino, "mtime": st.st_mtime}
            return now
        return st.st_mtime

    def move(src, dest_base, sub, action):
        dest = unique(os.path.join(dest_base, sub))
        parent = os.path.dirname(dest)
        if not safe_dir(parent):
            failures.append(f"Unsafe destination for {rel(src)}")
            return
        try:
            if not dry:
                os.makedirs(parent, exist_ok=True)
                os.link(src, dest, follow_symlinks=False)
                try:
                    os.unlink(src)
                except OSError:
                    os.unlink(dest)
                    raise
                st = os.lstat(dest)
                state.pop(rel(src), None)
                state[rel(dest)] = {"since": now, "inode": st.st_ino, "mtime": st.st_mtime}
            actions.append(f"{action}: {rel(src)} -> {rel(dest)}")
        except OSError as e:
            failures.append(f"{action} failed: {rel(src)}: {e}")

    # Each file advances at most one stage per run.
    archived = list(walk(ARCHIVE))
    temporary = list(walk(TEMP))

    for p in archived:
        try:
            if now - age_start(p, archived=True) > ARCHIVE_DAYS * DAY:
                if not dry:
                    os.unlink(p)
                    state.pop(rel(p), None)
                actions.append(f"delete expired archive: {rel(p)}")
        except OSError as e:
            failures.append(f"archive deletion failed: {rel(p)}: {e}")

    for p in temporary:
        try:
            if now - age_start(p) > TEMP_DAYS * DAY:
                move(p, ARCHIVE, os.path.relpath(p, TEMP), "archive")
        except OSError as e:
            failures.append(f"archive failed: {rel(p)}: {e}")

    for name in sorted(os.listdir(ROOT)):
        p = os.path.join(ROOT, name)
        # Hidden root files are configuration; directories are bot projects.
        if name.startswith(".") or os.path.isdir(p) or protected(p):
            continue
        try:
            if now - os.lstat(p).st_mtime > ROOT_DAYS * DAY:
                move(p, TEMP, name, "park")
        except OSError as e:
            failures.append(f"park failed: {name}: {e}")

    if not dry:
        for key in list(state):
            if not os.path.lexists(os.path.join(ROOT, key)):
                del state[key]
        if actions or os.path.exists(STATE):
            os.makedirs(os.path.dirname(STATE), exist_ok=True)
            tmp = STATE + ".tmp"
            with open(tmp, "w") as f:
                json.dump(state, f, indent=2, sort_keys=True)
                f.write("\n")
            os.replace(tmp, STATE)

    prefix = "[dry run] " if dry else ""
    for a in actions:
        print(prefix + a)
    for e in failures:
        print(prefix + "ERROR: " + e, file=sys.stderr)
    if dry:
        print(f"[dry run] {sum(a.startswith('park:') for a in actions)} loose root files would be parked; {len(actions)} actions total.")
    return 1 if failures else 0

if __name__ == "__main__":
    sys.exit(main())
