#!/usr/bin/env python3
"""Add one entry to the end of the incident log. Never changes earlier entries.
Usage: python3 add_entry.py  (prompts for each field)
Verify: python3 add_entry.py --verify
Export one: python3 add_entry.py --show 7   Export all: copy incident-log.md
"""
import sys, hashlib, re, datetime, zoneinfo, pathlib
LOG = pathlib.Path(__file__).with_name("incident-log.md")
FIELDS = ["Date of event","Time of event (start–end)","Location","What led up to it",
          "What happened","Exact words said (quoted, if known)","Who was present",
          "Outcome / what happened after","Evidence that exists"]
SEP = "\n---\n"
def entries():
    if not LOG.exists(): return []
    return [e for e in LOG.read_text().split(SEP) if e.strip().startswith("Entry #")]
def h(s): return hashlib.sha256(s.encode()).hexdigest()
def body_of(e): return e.rsplit("\nEntry hash:",1)[0]
def verify():
    prev = "GENESIS"; ok = True
    for e in entries():
        m = re.search(r"Previous-entry hash: (\S+)", e); eh = re.search(r"Entry hash: (\S+)", e)
        if not m or m.group(1)!=prev or not eh or eh.group(1)!=h(body_of(e)):
            print("BROKEN at:", e.splitlines()[0]); ok = False
        prev = eh.group(1) if eh else "?"
    print("Log intact." if ok else "Log has been altered."); return prev
def show(n):
    for e in entries():
        if e.startswith(f"Entry #: {int(n):04d}"): print(e)
def add():
    es = entries(); n = len(es)+1
    prev = re.search(r"Entry hash: (\S+)", es[-1]).group(1) if es else "GENESIS"
    now = datetime.datetime.now(zoneinfo.ZoneInfo("America/Denver")).strftime("%Y-%m-%d %H:%M %Z")
    lines = [f"Entry #: {n:04d}", f"Logged at: {now}"]
    for f in FIELDS: lines.append(f"{f}: {input(f+': ').strip()}")
    lines.append(f"Previous-entry hash: {prev}")
    body = "\n".join(lines)
    with LOG.open("a") as fh: fh.write(SEP + body + f"\nEntry hash: {h(body)}\n")
    print(f"Added Entry #{n:04d}.")
if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1]==["--verify"]: verify()
    elif a[:1]==["--show"]: show(a[1])
    else: add()
