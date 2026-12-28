#!/usr/bin/env python3
"""
BEC Wholegoods -> tracker sync check.

    python3 /workspace/inventory/sync_check.py                 # download, compare, rebuild only if changed
    python3 /workspace/inventory/sync_check.py --force         # rebuild even if nothing changed
    python3 /workspace/inventory/sync_check.py --file X.xlsx   # use an already-downloaded export instead of downloading
    python3 /workspace/inventory/sync_check.py --check-gdrive gdrive_copy.xlsx
                                                               # list edits in a downloaded Google Drive copy (DownloadFile of the latest dated upload) vs the last uploaded build
    python3 /workspace/inventory/sync_check.py --mark-uploaded # after a successful connector upload: remember that build as uploaded

Change detection uses a SHA-256 of the sheet names + cell values (not the file bytes, which differ on every export).
The on_order/ folder (file names + bytes) is fingerprinted too, so new order files also trigger a rebuild.
Exit codes: 0 = NO CHANGE (or no edits), 10 = changed and rebuilt (upload the printed file), 1 = error / edits found.
The upload itself goes through cursor UploadFile to user-Google-drive as a NEW dated copy into Inventory folder; this script prints the file and size.
"""
import sys, os, json, shutil, hashlib, subprocess, argparse, datetime as dt, glob, warnings
warnings.filterwarnings("ignore")
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import sheet_snapshot as S

URL = "https://docs.google.com/spreadsheets/d/1UIWPQ3MTNoFvee9KtKDzQ36tyD4H0WEz-2nnWEXW4dY/export?format=xlsx"
SRC = "/workspace/onhand.xlsx"
OUT = os.path.join(HERE, "BEC_Inventory_Tracker.xlsx")
TOTALS = os.path.splitext(OUT)[0] + ".totals.json"
SNAP = os.path.join(HERE, "snapshots")
STATE = os.path.join(SNAP, "last_synced.json")
SNAP_XLSX = os.path.join(SNAP, "onhand_last_synced.xlsx")
UPLOADED = os.path.join(SNAP, "last_uploaded_tracker.xlsx")
ON_ORDER = os.path.join(HERE, "on_order")
SIZE_WARN = 950_000
ONEDRIVE = {"connector": "user-Onedrive--work", "itemId": "D001249C130CA5D9!sbb3e93dc97cc484c8d22a85f957db07b",
            "path": "/Grok Bot/BEC_Inventory_Tracker.xlsx"}  # OLD location (folder gone as of 11/2/2026)
# NEW location (11/2/2026): Kelly's personal Google Drive, connector user-Google-drive (NOT --work).
# ACTIVE. Method (Kelly, 11/2/2026): each week upload a NEW dated copy BEC_Inventory_Tracker_YYYY-MM-DD.xlsx
# with cursor UploadFile -> user-Google-drive, folderId below, convertToGoogleFormat false. Kelly clears old copies herself.
# Then: --mark-uploaded --gdrive-id <new id>. Edit check: DownloadFile the latest id, then --check-gdrive <file>.
GDRIVE = {"connector": "user-Google-drive", "fileId": "1rLwdGGAWHL3IsTCL-T-T-EYZcgCXwwoA",
          "folderId": "1KYIihvJ033hdf3mvvB_p_tF6pNDrsYI0", "path": "My Drive/Inventory/BEC_Inventory_Tracker.xlsx",
          "grokBotFolderId": "1n9hpbZgBH1k_0Jqe0CIDvIps0QiIk79S",
          "rimssWholegoodCountId": "19J5zg3H3DMb5YkveWvq28tryWuESHam5"}
GDRIVE_LATEST = os.path.join(SNAP, "gdrive_latest.json")   # {"fileId","name","uploaded"} of the latest dated upload
def gdrive_latest():
    if os.path.exists(GDRIVE_LATEST): return json.load(open(GDRIVE_LATEST))
    return {"fileId": "10xwjHUFmglmI-GJCcl8B4gLDvaiyxyui", "name": "BEC_Inventory_Tracker_2026-11-02.xlsx", "uploaded": "2026-11-02"}
def dated_name(d=None): return "BEC_Inventory_Tracker_%s.xlsx" % (d or dt.date.today().isoformat())

def on_order_fingerprint():
    h = hashlib.sha256()
    for p in sorted(glob.glob(os.path.join(ON_ORDER, "*")) + glob.glob(os.path.join(HERE, "physical_counts_*.json")) + glob.glob(os.path.join(HERE, "rimss_wgid_*.json")) + glob.glob(os.path.join(HERE, "physical_part_counts_*.json")) + glob.glob(os.path.join(HERE, "serial_additions_*.json")) + glob.glob(os.path.join(HERE, "model_overrides_*.json")) + glob.glob(os.path.join(HERE, "rimss_models_*.json"))):
        if os.path.isfile(p) and not os.path.basename(p).startswith("~$"):
            h.update(os.path.basename(p).encode()); h.update(open(p, "rb").read())
    return h.hexdigest()

def load_state():
    return json.load(open(STATE)) if os.path.exists(STATE) else None

def save_state(vals_hash, oo_hash, totals, src_copy):
    os.makedirs(SNAP, exist_ok=True)
    shutil.copy2(src_copy, SNAP_XLSX)
    json.dump({"synced_at": dt.datetime.now().isoformat(timespec="seconds"), "values_hash": vals_hash, "on_order_hash": oo_hash,
               "totals": totals, "snapshot": SNAP_XLSX, "tracker": OUT}, open(STATE, "w"), indent=1)

def fmt_delta(new, old):
    d = new - old
    return "%s (%s%s)" % (new, "+" if d > 0 else "", d) if d else "%s (no change)" % new

def totals_table(new, old):
    lines = []
    for kind in ("machines", "attachments"):
        for L, v in new.get(kind, {}).items():
            o = (old or {}).get(kind, {}).get(L, {"on_hand": v["on_hand"], "on_order": v["on_order"]})
            lines.append("  %-11s %-12s on hand %-16s on order %s" % (kind.capitalize(), L, fmt_delta(v["on_hand"], o["on_hand"]), fmt_delta(v["on_order"], o["on_order"])))
    return "\n".join(lines)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true"); ap.add_argument("--file")
    ap.add_argument("--check-onedrive", "--check-gdrive", dest="check_onedrive"); ap.add_argument("--gdrive-id"); ap.add_argument("--mark-uploaded", action="store_true")
    a = ap.parse_args()
    if a.check_onedrive:
        import xlsx_compare
        if not os.path.exists(UPLOADED):
            print("No record of the last uploaded build (%s)." % UPLOADED); return 1
        e = xlsx_compare.compare(UPLOADED, a.check_onedrive)
        if not e:
            print("NO EDITS: the Drive copy matches the last uploaded build - safe to overwrite."); return 0
        print("EDITS FOUND in the Drive copy (%d) - do NOT overwrite until they're handled:" % len(e))
        for s_, where, what in e[:60]: print("  %s | %s | %s" % (s_, where, what[:250]))
        return 1
    if a.mark_uploaded:
        os.makedirs(SNAP, exist_ok=True); shutil.copy2(OUT, UPLOADED)
        print("Recorded %s (%s bytes) as the last uploaded build." % (OUT, format(os.path.getsize(OUT), ",")))
        if a.gdrive_id:
            json.dump({"fileId": a.gdrive_id, "name": dated_name(), "uploaded": dt.date.today().isoformat()}, open(GDRIVE_LATEST, "w"), indent=1)
            print("Recorded latest Google Drive file id %s" % a.gdrive_id)
        return 0

    os.makedirs(SNAP, exist_ok=True)
    new_path = a.file or os.path.join(SNAP, "onhand_download.xlsx")
    if not a.file:
        r = subprocess.run(["curl", "-sSL", "--fail", "-o", new_path, URL], capture_output=True, text=True)
        if r.returncode != 0:
            print("ERROR: download failed: %s" % r.stderr.strip()); return 1
    try:
        new_vals = S.values(new_path)
    except Exception as ex:
        print("ERROR: downloaded file isn't a readable workbook (%s)" % ex); return 1
    new_hash, oo_hash = S.content_hash(new_vals), on_order_fingerprint()
    st = load_state()
    changed_src = not st or st["values_hash"] != new_hash
    changed_oo = not st or st.get("on_order_hash") != oo_hash
    if st and not changed_src and not changed_oo and not a.force:
        print("NO CHANGE: BEC Wholegoods cell values match the snapshot from %s (hash %s); on_order/ unchanged. Nothing to rebuild or upload."
              % (st["synced_at"], new_hash[:12]))
        return 0

    print("CHANGED: %s" % ", ".join(x for x in ("BEC Wholegoods cell values" if changed_src else "", "on_order/ files" if changed_oo else "",
                                                  "forced" if a.force and not (changed_src or changed_oo) else "") if x))
    if st and changed_src and os.path.exists(SNAP_XLSX):
        d = S.diff(S.values(SNAP_XLSX), new_vals, 3)
        if d["tabs_added"]: print("  tabs added: %s" % ", ".join(d["tabs_added"]))
        if d["tabs_removed"]: print("  tabs removed: %s" % ", ".join(d["tabs_removed"]))
        for t, x in d["sheets"].items():
            print("  %-34s rows %d -> %d | rows added %d, removed %d (by content; an edited row counts as 1 removed + 1 added)"
                  % (t.strip(), x["rows_old"], x["rows_new"], x["added"], x["removed"]))
    old_totals = st["totals"] if st else (json.load(open(TOTALS)) if os.path.exists(TOTALS) else None)
    if new_path != SRC:
        shutil.copy2(new_path, SRC)
    r = subprocess.run([sys.executable, os.path.join(HERE, "build_tracker.py"), SRC, OUT], capture_output=True, text=True, timeout=900)
    if r.returncode != 0:
        print("ERROR: build failed:\n" + (r.stderr or r.stdout)[-3000:]); return 1
    for ln in r.stdout.splitlines():
        if ln.startswith("WARNING"): print(ln)
    tot = json.load(open(TOTALS))
    print("Totals (each unit counted once):")
    print(totals_table(tot, old_totals))
    if old_totals and old_totals.get("rows"):
        rc = ["%s %s" % (k, fmt_delta(v, old_totals["rows"].get(k, v))) for k, v in tot["rows"].items()]
        print("  Tracker rows: " + "; ".join(rc))
    size = os.path.getsize(OUT)
    print("UPLOAD FILE: %s" % OUT)
    print("UPLOAD SIZE: %s bytes (%.0f KB)%s" % (format(size, ","), size / 1024, "  ** OVER %s-byte LIMIT **" % format(SIZE_WARN, ",") if size > SIZE_WARN else ""))
    L = gdrive_latest()
    print("UPLOAD TO:   Google Drive (%s, NOT --work) folderId %s (Inventory folder) as NEW file %s, convertToGoogleFormat false"
          % (GDRIVE["connector"], GDRIVE["folderId"], dated_name()))
    print("             first: DownloadFile latest id %s (%s) and run --check-gdrive <file>; after: --mark-uploaded --gdrive-id <new id>"
          % (L["fileId"], L["name"]))
    save_state(new_hash, oo_hash, {k: tot[k] for k in ("machines", "attachments", "rows")}, new_path)
    return 10 if size <= SIZE_WARN else 1

if __name__ == "__main__":
    sys.exit(main())
