#!/bin/sh
id=$1
curl -s -m 20 -A "Mozilla/5.0" "https://www.utah.gov/pmn/sitemap/notice/$id.html" > /tmp/pmn_$id.html
python3 - $id <<'P'
import sys,re,html
id=sys.argv[1]; t=open(f"/tmp/pmn_{id}.html",errors="ignore").read()
def g(k):
    m=re.search(r"<dt>\s*"+k+r"\s*</dt>\s*<dd>(.*?)</dd>",t,re.S); return html.unescape(re.sub(r"<[^>]+>|\s+"," ",m.group(1))).strip() if m else ""
ti=g("Notice Title")
if ti:
    print(id,"|",ti,"|",g("Entity"),"|",g("Public Body"))
    if re.search(r"bid|rfp|rfq|proposal|construction|qualif|solicit",ti,re.I):
        open(f"/workspace/cz1113/pmn/{id}.html","w").write(t)
P
rm -f /tmp/pmn_$id.html
