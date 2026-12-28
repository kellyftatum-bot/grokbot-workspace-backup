#!/usr/bin/env python3
"""Add exclusions to .gitignore before staging. Never moves or deletes workspace files."""
import os, sys, subprocess, json, re, stat, zipfile, tempfile, collections

ROOT = os.environ.get("OVERWATCH_ROOT", "/workspace")
os.chdir(ROOT)
MB = 1_000_000
HARD_LIMIT = 95 * MB
FILE_LIMIT = int(os.environ.get("OVERWATCH_MAX_FILE_MB", "5")) * MB
ZIP_LIMIT = 10 * MB

def git(*args, input=None, check=True):
    return subprocess.run(["git", *args], input=input, stdout=subprocess.PIPE,
                          stderr=subprocess.PIPE, check=check)

def split(b):
    return [os.fsdecode(x) for x in b.split(b"\0") if x]

def escape(p):
    out = []
    for c in p:
        if c in "\\*?[]!#":
            out.append("\\")
        out.append(c)
    s = "".join(out)
    # Git strips trailing spaces unless escaped.
    n = len(s) - len(s.rstrip(" "))
    if n:
        s = s[:-n] + "\\ " * n
    return "/" + s

SECRET_PATTERNS = [
    r"-----BEGIN (RSA |EC |DSA |OPENSSH |ENCRYPTED )?PRIVATE KEY-----",
    r"gh[pousr]_[A-Za-z0-9]{30,}",
    r"github_pat_[A-Za-z0-9_]{30,}",
    r"(AKIA|ASIA)[A-Z0-9]{16}",
    r"AIza[0-9A-Za-z_-]{35}",
    r"\bsk-(proj-|ant-|live_|test_)[A-Za-z0-9_-]{20,}",
    r"\bsk-[A-Za-z0-9]{32,}",
    r"(sk|rk)_(live|test)_[A-Za-z0-9]{16,}",
    r"xox[baprs]-[A-Za-z0-9-]{10,}",
    r"eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}",
    r"ya29\.[A-Za-z0-9_-]{20,}",
    r"https?://[^\s/:@\"']{2,}:[^\s/@\"']{6,}@[^\s/\"']+",
    r"(?i)[\"']?(api[_-]?key|api[_-]?secret|client[_-]?secret|access[_-]?token|refresh[_-]?token|auth[_-]?token|secret[_-]?key|password|passwd|private[_-]?key)[\"']?\s*[:=]\s*[\"'][^\"'\s]{12,}[\"']",
    r"(?i)bearer\s+[A-Za-z0-9_.=-]{24,}",
    r"(?i)(x-amz-signature|x-amz-credential)=",
]
COMPILED = [re.compile(p.encode()) for p in SECRET_PATTERNS]

def candidates():
    return sorted(set(split(git("ls-files", "-z", "--cached", "--others", "--exclude-standard").stdout)))

def is_repo(p):
    return os.path.lexists(os.path.join(p, ".git")) or (
        os.path.isfile(os.path.join(p, "HEAD")) and
        os.path.isdir(os.path.join(p, "objects")) and
        os.path.isdir(os.path.join(p, "refs")))

def main():
    exclusions = {}
    def add(p, reason, directory=False):
        p = p.rstrip("/")
        exclusions[escape(p) + ("/" if directory else "")] = reason

    # Discover nested repositories and virtual environments, including ignored ones.
    for dp, dns, fns in os.walk(ROOT):
        rel = os.path.relpath(dp, ROOT)
        if rel != ".":
            if is_repo(dp):
                add(rel, "nested git repository", True)
                dns[:] = []
                continue
            if "pyvenv.cfg" in fns:
                add(rel, "virtual environment", True)
                dns[:] = []
                continue
            if ("Local State" in fns and ("Default" in dns or "First Run" in fns)) or (
                "Preferences" in fns and ("Cookies" in fns or "Login Data" in fns or "Web Data" in fns or "Network" in dns)
            ) or "cookies.sqlite" in fns:
                add(rel, "browser profile", True)
                dns[:] = []
                continue
        dns[:] = [d for d in dns if d != ".git" and not os.path.islink(os.path.join(dp, d))]

    def write_exclusions():
        path = os.path.join(ROOT, ".gitignore")
        existing = open(path, encoding="utf-8", errors="surrogateescape").read() if os.path.exists(path) else ""
        lines = set(existing.splitlines())
        new = collections.defaultdict(list)
        for pattern, reason in sorted(exclusions.items()):
            if pattern not in lines:
                new[reason].append(pattern)
        if new:
            with open(path, "a", encoding="utf-8", errors="surrogateescape") as f:
                if existing and not existing.endswith("\n"):
                    f.write("\n")
                for reason, pats in new.items():
                    f.write("\n# Auto-excluded: " + reason + "\n")
                    for p in pats:
                        f.write(p + "\n")
        return sum(len(v) for v in new.values())

    write_exclusions()

    # Remove newly ignored paths from the index only; local files remain untouched.
    tracked = split(git("ls-files", "-z", "--cached").stdout)
    if tracked:
        r = git("check-ignore", "--no-index", "-z", "--stdin",
                input=b"".join(os.fsencode(p) + b"\0" for p in tracked), check=False)
        if r.returncode not in (0, 1):
            raise RuntimeError(r.stderr.decode(errors="replace"))
        ignored = split(r.stdout)
        if ignored:
            for i in range(0, len(ignored), 200):
                git("--literal-pathspecs", "rm", "--cached", "-r", "-q", "--ignore-unmatch", "--", *ignored[i:i+200])

    scan = []
    for p in candidates():
        p0 = p.rstrip("/")
        try:
            st = os.lstat(p0)
        except FileNotFoundError:
            continue
        if stat.S_ISLNK(st.st_mode):
            continue
        if stat.S_ISDIR(st.st_mode):
            add(p0, "nested git repository" if is_repo(p0) else "unexpected directory", True)
            continue
        if not stat.S_ISREG(st.st_mode):
            add(p0, "special file")
            continue
        if st.st_size > HARD_LIMIT:
            add(p0, "file over 95 MB")
            continue
        if p0.lower().endswith(".zip") and st.st_size > ZIP_LIMIT:
            add(p0, "zip archive over 10 MB")
            continue
        if st.st_size > FILE_LIMIT:
            add(p0, "file over backup size limit")
            continue
        try:
            with open(p0, "rb") as f:
                head = f.read(4)
        except OSError:
            add(p0, "unreadable file")
            continue
        if head == b"\x7fELF":
            add(p0, "compiled binary")
            continue
        scan.append(p0)

    # Use ripgrep when available; otherwise use Python.
    import shutil
    rg = shutil.which("rg")
    secret_hits = set()
    if rg:
        with tempfile.NamedTemporaryFile("w", delete=False) as tf:
            tf.write("\n".join(SECRET_PATTERNS) + "\n")
            pattern_file = tf.name
        try:
            for i in range(0, len(scan), 300):
                batch = scan[i:i+300]
                r = subprocess.run([rg, "--no-config", "--no-ignore", "--hidden", "-a", "-l", "-0",
                                    "-f", pattern_file, "--", *batch], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
                if r.returncode not in (0, 1):
                    raise RuntimeError("Secret scan failed: " + r.stderr.decode(errors="replace")[:500])
                secret_hits.update(split(r.stdout))
        finally:
            os.unlink(pattern_file)

    for p in scan:
        ext = os.path.splitext(p)[1].lower()
        try:
            if not rg:
                data = open(p, "rb").read()
                if any(c.search(data) for c in COMPILED):
                    secret_hits.add(p)
            if ext in (".docx", ".xlsx", ".pptx", ".epub", ".zip", ".odt", ".ods"):
                try:
                    with zipfile.ZipFile(p) as z:
                        total = 0
                        for info in z.infolist():
                            total += info.file_size
                            if total > 100 * MB:
                                add(p, "archive too large to inspect")
                                break
                            name = info.filename.lower()
                            base = os.path.basename(name)
                            if ext == ".zip" and (base.startswith(".env") or base.endswith((".pem", ".key")) or "credential" in base):
                                add(p, "archive containing sensitive filenames")
                                break
                            if name.endswith((".xml", ".rels", ".txt", ".html", ".htm", ".json", ".csv", ".md", ".py", ".js", ".yaml", ".yml", ".ini", ".sh")):
                                data = z.read(info)
                                if any(c.search(data) for c in COMPILED[:12]):
                                    secret_hits.add(p)
                                    break
                except zipfile.BadZipFile:
                    if ext == ".zip":
                        add(p, "unreadable archive")
        except (OSError, RuntimeError, zipfile.BadZipFile):
            add(p, "unreadable file")

    for p in secret_hits:
        add(p, "possible secret or token")

    write_exclusions()
    tracked = split(git("ls-files", "-z", "--cached").stdout)
    if tracked:
        r = git("check-ignore", "--no-index", "-z", "--stdin",
                input=b"".join(os.fsencode(p) + b"\0" for p in tracked), check=False)
        if r.returncode not in (0, 1):
            raise RuntimeError(r.stderr.decode(errors="replace"))
        ignored = split(r.stdout)
        for i in range(0, len(ignored), 200):
            git("--literal-pathspecs", "rm", "--cached", "-r", "-q", "--ignore-unmatch", "--", *ignored[i:i+200])

    counts = collections.Counter(exclusions.values())
    if any(counts.values()):
        print("Preflight exclusions: " + ", ".join(f"{k}: {v}" for k, v in sorted(counts.items())), file=sys.stderr)

if __name__ == "__main__":
    main()
