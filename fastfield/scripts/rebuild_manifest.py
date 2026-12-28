#!/usr/bin/env python3
import json
from pathlib import Path
from collections import Counter

BASE = Path("/workspace/fastfield")
ASSETS = Path("/cursor/stores/user/grok-bot/agents/1c46ca3d-6b0c-45cf-b4a3-3c0a5dfdd02f/assets")
OUTDIR = BASE / "threads"
OUTDIR.mkdir(parents=True, exist_ok=True)

msg_ids = {m["id"] for m in json.loads((BASE / "messages.json").read_text())}
all_threads = json.loads((BASE / "threads.json").read_text())

def try_parse(text):
    i = text.find("{")
    j = text.rfind("}")
    if i == -1 or j == -1:
        return None
    chunk = text[i : j + 1]
    if "bytes from the middle" in chunk:
        return None
    try:
        data = json.loads(chunk)
    except Exception:
        return None
    if isinstance(data, dict) and "messages" in data and data.get("id") in all_threads:
        return data
    return None

found = {}
for p in list(OUTDIR.glob("*.json")) + list(ASSETS.glob("*.txt")):
    try:
        text = p.read_text(errors="replace")
    except Exception:
        continue
    if p.suffix == ".json" and p.parent == OUTDIR:
        try:
            data = json.loads(text)
        except Exception:
            continue
        if isinstance(data, dict) and "messages" in data and data.get("id") in all_threads:
            tid = data["id"]
            if tid not in found or found[tid][0].stat().st_size < p.stat().st_size:
                found[tid] = (p, data)
        continue
    data = try_parse(text)
    if not data:
        continue
    tid = data["id"]
    if tid not in found or found[tid][0].stat().st_size < p.stat().st_size:
        found[tid] = (p, data)

atts = []
skipped = []
labeled = 0
for tid, (p, data) in found.items():
    (OUTDIR / f"{tid}.json").write_text(json.dumps(data))
    for m in data["messages"]:
        mid = m["id"]
        if mid not in msg_ids:
            continue
        labeled += 1
        at = m.get("attachments") or []
        if not at:
            skipped.append(
                {
                    "id": mid,
                    "subject": m.get("subject"),
                    "from": m.get("from"),
                    "date": m.get("date"),
                    "reason": "no attachments",
                }
            )
            continue
        for a in at:
            mime = a.get("mimeType") or ""
            name = a.get("filename") or ""
            is_image = mime.startswith("image/") or name.lower().endswith(
                (".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp")
            )
            atts.append(
                {
                    "messageId": mid,
                    "threadId": m.get("threadId"),
                    "date": m.get("date"),
                    "from": m.get("from"),
                    "subject": m.get("subject"),
                    "filename": name,
                    "mimeType": mime,
                    "sizeBytes": a.get("sizeBytes"),
                    "attachmentId": a.get("attachmentId"),
                    "skip_reason": "inline image/logo" if is_image and mime != "application/pdf" else None,
                }
            )

keep = [a for a in atts if not a["skip_reason"]]
skip_img = [a for a in atts if a["skip_reason"]]
missing = [t for t in all_threads if t not in found]
manifest = {
    "threads_done": sorted(found),
    "attachments": keep,
    "skipped_images": skip_img,
    "skipped_msgs": skipped,
    "missing_threads": missing,
}
(BASE / "manifest.json").write_text(json.dumps(manifest))
print(
    json.dumps(
        {
            "threads_complete": len(found),
            "threads_total": len(all_threads),
            "missing": len(missing),
            "emails_inventoried": labeled,
            "emails_total": len(msg_ids),
            "pdfs": len(keep),
            "images_skipped": len(skip_img),
            "msgs_no_att": len(skipped),
            "size_mb": round(sum((a.get("sizeBytes") or 0) for a in keep) / 1024 / 1024, 1),
            "next_threads": missing[:20],
        }
    )
)
