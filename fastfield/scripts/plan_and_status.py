#!/usr/bin/env python3
"""Plan next uploads and refresh STATUS.json / queue files."""
import json
import os
import re
from pathlib import Path
from collections import defaultdict

BASE = Path("/workspace/fastfield")
PDFS = BASE / "pdfs"
PDFS.mkdir(parents=True, exist_ok=True)

manifest = json.loads((BASE / "manifest.json").read_text())
log = json.loads((BASE / "upload_log.json").read_text())
drive_files = []
drive_path = BASE / "drive_listing.json"
if drive_path.exists():
    drive_files = json.loads(drive_path.read_text())

# existing drive (name, size)
drive_by_name = defaultdict(list)
for f in drive_files:
    name = f.get("name") or f.get("title")
    size = f.get("sizeBytes") or f.get("size") or f.get("size_bytes")
    if size is not None:
        try:
            size = int(size)
        except Exception:
            size = None
    if name:
        drive_by_name[name].append({"size": size, "id": f.get("id") or f.get("fileId"), "raw": f})

uploaded = log.get("uploaded") or []
skipped = log.get("skipped_already_in_drive") or []
failures = log.get("failures") or []

# Keys already handled: messageId+attachmentId or filename+size
done_keys = set()
done_name_size = set()
for rec in uploaded + skipped:
    mid = rec.get("messageId")
    aid = rec.get("attachmentId")
    if mid and aid:
        done_keys.add((mid, aid))
    # Intra-manifest same name+size extras are logged as skipped by
    # messageId+attachmentId only. Do not mark (name, size) done, or
    # the not-yet-uploaded keeper would also be dropped from the queue.
    if rec.get("skip_kind") == "intra_manifest_duplicate":
        continue
    fn = rec.get("filename") or rec.get("original_filename")
    sz = rec.get("sizeBytes")
    if fn is not None and sz is not None:
        done_name_size.add((fn, int(sz)))
        # also dest name
    dest = rec.get("dest_filename") or rec.get("filename")
    if dest is not None and sz is not None:
        done_name_size.add((dest, int(sz)))

# names reserved in drive or already uploaded
reserved_names = set(drive_by_name.keys())
for rec in uploaded:
    reserved_names.add(rec.get("dest_filename") or rec.get("filename"))

def email_date(iso):
    if not iso:
        return "unknown"
    return iso[:10]

def unique_dest(filename, date_str, message_id, taken):
    if filename not in taken:
        return filename
    stem, ext = os.path.splitext(filename)
    cand = f"{stem}_{date_str}{ext}"
    if cand not in taken:
        return cand
    cand = f"{stem}_{date_str}_{message_id}{ext}"
    n = 2
    base = cand
    while cand in taken:
        cand = f"{stem}_{date_str}_{message_id}_{n}{ext}"
        n += 1
    return cand

safe_re = re.compile(r"[^A-Za-z0-9._,-]+")

def local_path(att, dest):
    mid = att["messageId"]
    # keep dest but make path unique
    return str(PDFS / f"{mid}__{dest}")

queue = []
skip_now = []
for att in manifest.get("attachments") or []:
    mid = att["messageId"]
    aid = att["attachmentId"]
    fn = att["filename"]
    sz = att.get("sizeBytes")
    if sz is not None:
        sz = int(sz)
    key = (mid, aid)
    if key in done_keys or (fn, sz) in done_name_size:
        continue
    # already in drive with same name+size?
    existing = drive_by_name.get(fn) or []
    if any(e["size"] == sz for e in existing if e["size"] is not None):
        skip_now.append({
            "messageId": mid,
            "attachmentId": aid,
            "filename": fn,
            "sizeBytes": sz,
            "email_date": email_date(att.get("date")),
            "reason": "same name and size already in Drive",
            "status": "skipped",
        })
        done_name_size.add((fn, sz))
        continue
    dest = unique_dest(fn, email_date(att.get("date")), mid, reserved_names)
    reserved_names.add(dest)
    done_name_size.add((fn, sz))
    done_name_size.add((dest, sz))
    lp = local_path(att, dest)
    exists_local = os.path.exists(lp) and (sz is None or os.path.getsize(lp) == sz)
    queue.append({
        "messageId": mid,
        "attachmentId": aid,
        "threadId": att.get("threadId"),
        "filename": fn,
        "dest_filename": dest,
        "sizeBytes": sz,
        "email_date": email_date(att.get("date")),
        "date": att.get("date"),
        "local_path": lp,
        "downloaded": exists_local,
        "gmail_file_id": f"{mid}/{aid}",
    })

(BASE / "upload_queue.json").write_text(json.dumps(queue))
if skip_now:
    # merge into log skipped
    log["skipped_already_in_drive"] = skipped + skip_now
    (BASE / "upload_log.json").write_text(json.dumps(log, indent=2))

# status
emails_total = 3360
threads_total = 213
threads_done = len(manifest.get("threads_done") or [])
missing = manifest.get("missing_threads") or []
inventoried = 0
msg_ids = {m["id"] for m in json.loads((BASE / "messages.json").read_text())}
for p in (BASE / "threads").glob("*.json"):
    data = json.loads(p.read_text())
    inventoried += sum(1 for msg in data.get("messages", []) if msg.get("id") in msg_ids)

status = {
    "inventory": {
        "threads_done": threads_done,
        "threads_total": threads_total,
        "threads_remaining": len(missing),
        "emails_total": emails_total,
        "emails_inventoried": inventoried,
        "emails_remaining": emails_total - inventoried,
    },
    "attachments_inventoried": len(manifest.get("attachments") or []),
    "skipped_msgs_no_attachment": manifest.get("skipped_msgs") or [],
    "skipped_images": len(manifest.get("skipped_images") or []),
    "uploaded_count": len(uploaded),
    "skipped_already_in_drive_count": len(log.get("skipped_already_in_drive") or []),
    "failures_count": len(failures),
    "queue_remaining": len(queue),
    "queue_already_downloaded": sum(1 for q in queue if q["downloaded"]),
    "notes": "In progress. Same BEC FastField folder. Do not modify emails or overwrite Drive files.",
}
(BASE / "STATUS.json").write_text(json.dumps(status, indent=2))
print(json.dumps({
    **{k: status[k] for k in status if k != "skipped_msgs_no_attachment"},
    "next_queue": [
        {"dest": q["dest_filename"], "size": q["sizeBytes"], "downloaded": q["downloaded"], "messageId": q["messageId"]}
        for q in queue[:25]
    ],
    "next_threads": missing[:15],
}, indent=2))
