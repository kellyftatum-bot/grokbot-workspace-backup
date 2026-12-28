#!/usr/bin/env python3
"""Helpers for FastField download/upload batches."""
import json
import os
import sys
from pathlib import Path
from datetime import datetime

BASE = Path("/workspace/fastfield")
PDFS = BASE / "pdfs"
PDFS.mkdir(parents=True, exist_ok=True)
FOLDER_ID = "1Rv8mQYbNbKUAunW-Dtn_XyNjqr3DluuV"
BATCH = 20

def loadj(name):
    return json.loads((BASE / name).read_text())

def savej(name, data, indent=None):
    path = BASE / name
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(data, indent=indent) if indent is not None else json.dumps(data))
    tmp.replace(path)

def prepare(n=BATCH):
    queue = loadj("upload_queue.json")
    pending = [q for q in queue if not q.get("downloaded")]
    batch = pending[:n]
    savej("next_downloads.json", batch, indent=2)
    lines = []
    for i, q in enumerate(batch, 1):
        lines.append(str(i))
        lines.append(q["gmail_file_id"])
        lines.append(q["local_path"])
        lines.append(q["dest_filename"])
    (BASE / "dl20.txt").write_text("\n".join(lines) + ("\n" if lines else ""))
    print(json.dumps({
        "prepared": len(batch),
        "queue_remaining": len(queue),
        "items": [
            {
                "i": i + 1,
                "gmail_file_id": q["gmail_file_id"],
                "local_path": q["local_path"],
                "dest_filename": q["dest_filename"],
                "sizeBytes": q["sizeBytes"],
                "messageId": q["messageId"],
                "email_date": q.get("email_date"),
            }
            for i, q in enumerate(batch)
        ],
    }, indent=2))

def check():
    batch = loadj("next_downloads.json")
    ready = []
    problems = []
    for q in batch:
        lp = q["local_path"]
        expected = q.get("sizeBytes")
        if not os.path.exists(lp):
            problems.append({"dest": q["dest_filename"], "local_path": lp, "reason": "missing after download", **{k: q.get(k) for k in ("messageId","attachmentId","filename","sizeBytes","email_date")}})
            continue
        actual = os.path.getsize(lp)
        if expected is not None and actual != int(expected):
            problems.append({
                "dest": q["dest_filename"], "local_path": lp,
                "reason": f"size mismatch expected={expected} actual={actual}",
                "actual": actual,
                **{k: q.get(k) for k in ("messageId","attachmentId","filename","sizeBytes","email_date")},
            })
            continue
        item = dict(q)
        item["actual_size"] = actual
        ready.append(item)
    savej("ready_to_upload.json", ready, indent=2)
    print(json.dumps({"ready": len(ready), "problems": problems}, indent=2))

def _refresh_status(log, extra_notes=None):
    # Keep inventory from existing STATUS; just refresh counts.
    status_path = BASE / "STATUS.json"
    status = loadj("STATUS.json") if status_path.exists() else {}
    uploaded = log.get("uploaded") or []
    skipped = log.get("skipped_already_in_drive") or []
    failures = log.get("failures") or []
    queue = loadj("upload_queue.json") if (BASE / "upload_queue.json").exists() else []
    # remaining approx: attachments not yet in uploaded/skipped
    done_keys = {(r.get("messageId"), r.get("attachmentId")) for r in uploaded + skipped if r.get("messageId") and r.get("attachmentId")}
    remaining = sum(1 for q in queue if (q.get("messageId"), q.get("attachmentId")) not in done_keys)
    inv = status.get("inventory") or {
        "threads_done": 213, "threads_total": 213, "threads_remaining": 0,
        "emails_total": 3360, "emails_inventoried": 3360, "emails_remaining": 0,
    }
    notes = extra_notes or status.get("notes") or "In progress. Same BEC FastField folder. Do not modify emails or overwrite Drive files."
    new_status = {
        "inventory": inv,
        "attachments_inventoried": status.get("attachments_inventoried", 3355),
        "skipped_msgs_no_attachment": status.get("skipped_msgs_no_attachment") or [],
        "skipped_images": status.get("skipped_images", 0),
        "uploaded_count": len(uploaded),
        "skipped_already_in_drive_count": len(skipped),
        "failures_count": len(failures),
        "queue_remaining": remaining,
        "queue_already_downloaded": sum(1 for p in PDFS.glob("*") if p.is_file()),
        "notes": notes,
    }
    savej("STATUS.json", new_status, indent=2)
    return new_status

def log_uploads(results):
    """results: list of dicts with dest_filename, drive_file_id, drive_link, mimeType?, sizeBytes?"""
    log = loadj("upload_log.json")
    drive = loadj("drive_listing.json")
    ready = {q["dest_filename"]: q for q in loadj("ready_to_upload.json")}
    # also index next_downloads in case ready is stale
    for q in loadj("next_downloads.json"):
        ready.setdefault(q["dest_filename"], q)

    logged = []
    for r in results:
        dest = r["dest_filename"]
        q = ready.get(dest) or {}
        rec = {
            "filename": q.get("filename") or dest,
            "original_filename": q.get("filename") or dest,
            "dest_filename": dest,
            "sizeBytes": q.get("sizeBytes") or q.get("actual_size") or r.get("sizeBytes"),
            "messageId": q.get("messageId"),
            "attachmentId": q.get("attachmentId"),
            "email_date": q.get("email_date"),
            "drive_file_id": r["drive_file_id"],
            "drive_link": r.get("drive_link") or f"https://drive.google.com/file/d/{r['drive_file_id']}/view?usp=drivesdk",
            "status": "uploaded",
        }
        log.setdefault("uploaded", []).append(rec)
        drive.append({
            "name": dest,
            "sizeBytes": rec["sizeBytes"],
            "id": r["drive_file_id"],
            "webViewLink": rec["drive_link"],
            "mimeType": r.get("mimeType") or "application/pdf",
        })
        lp = q.get("local_path")
        if lp and os.path.exists(lp):
            os.remove(lp)
        logged.append({"dest": dest, "drive_file_id": r["drive_file_id"]})

    savej("upload_log.json", log, indent=2)
    savej("drive_listing.json", drive, indent=2)
    notes = (
        f"In progress. Inventory complete. {len(log['uploaded'])} uploaded, "
        f"{len(log.get('skipped_already_in_drive') or [])} intra-manifest extras skipped, "
        f"{len(log.get('failures') or [])} failures. Same BEC FastField folder. "
        "Do not modify emails or overwrite Drive files. Resume: plan_and_status.py; "
        "upload ready_to_upload.json; download next_downloads.json (dl20.txt). "
        "Local pdfs should be empty after a completed batch."
    )
    status = _refresh_status(log, notes)
    print(json.dumps({"logged": logged, "uploaded_count": status["uploaded_count"],
                      "skipped": status["skipped_already_in_drive_count"],
                      "failures": status["failures_count"],
                      "queue_remaining": status["queue_remaining"],
                      "local_pdfs": status["queue_already_downloaded"]}, indent=2))

def log_failures(items):
    log = loadj("upload_log.json")
    for it in items:
        rec = {
            "filename": it.get("filename") or it.get("dest_filename"),
            "dest_filename": it.get("dest_filename") or it.get("filename"),
            "sizeBytes": it.get("sizeBytes"),
            "messageId": it.get("messageId"),
            "attachmentId": it.get("attachmentId"),
            "email_date": it.get("email_date"),
            "reason": it.get("reason"),
            "status": "failed",
        }
        log.setdefault("failures", []).append(rec)
        lp = it.get("local_path")
        if lp and os.path.exists(lp):
            # keep failed files for inspection? instructions say leave clean checkpoint.
            # keep them for now so we can retry; just log.
            pass
    savej("upload_log.json", log, indent=2)
    status = _refresh_status(log)
    print(json.dumps({"failures_added": len(items), "failures_count": status["failures_count"]}, indent=2))

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "prepare"
    if cmd == "prepare":
        n = int(sys.argv[2]) if len(sys.argv) > 2 else BATCH
        prepare(n)
    elif cmd == "check":
        check()
    elif cmd == "log_uploads":
        # read results from stdin or file
        src = sys.argv[2] if len(sys.argv) > 2 else None
        data = json.loads(Path(src).read_text() if src else sys.stdin.read())
        log_uploads(data)
    elif cmd == "log_failures":
        src = sys.argv[2] if len(sys.argv) > 2 else None
        data = json.loads(Path(src).read_text() if src else sys.stdin.read())
        log_failures(data)
    else:
        raise SystemExit(f"unknown cmd {cmd}")
