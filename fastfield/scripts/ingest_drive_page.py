#!/usr/bin/env python3
import json, re, sys
from pathlib import Path

def resolve(path):
    p=Path(path)
    raw=p.read_text(errors="replace")
    m=re.search(r"Full text:\s+(\S+)", raw)
    if m:
        full=Path(m.group(1).rstrip(").,;"))
        if full.exists():
            return full.read_text(errors="replace")
    return raw

def extract(text):
    start=text.find("{")
    end=text.rfind("}")+1
    return json.loads(text[start:end])

def main():
    src, dest = sys.argv[1], sys.argv[2]
    data=extract(resolve(src))
    files=data.get("files") or []
    pdfs=[f for f in files if f.get("mimeType")=="application/pdf" or str(f.get("name","")).lower().endswith(".pdf")]
    other=[f for f in files if f not in pdfs]
    token=data.get("nextPageToken")
    out={"files":[{"id":f.get("id"),"name":f.get("name"),"mimeType":f.get("mimeType"),"size":f.get("size")} for f in files], "nextPageToken": token}
    Path(dest).write_text(json.dumps(out))
    tokpath=Path("/workspace/fastfield/final_drive_pages/next_token.txt")
    tokpath.write_text(token or "")
    print(json.dumps({
        "saved": dest,
        "files": len(files),
        "pdfs": len(pdfs),
        "others": [{"name": f.get("name"), "id": f.get("id"), "mimeType": f.get("mimeType")} for f in other],
        "has_next": bool(token),
        "token_len": len(token or ""),
    }))

if __name__ == "__main__":
    main()
