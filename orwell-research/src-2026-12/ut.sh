#!/bin/bash
# usage: ut.sh url outname
curl -skL -H "Accept: text/html,application/xhtml+xml" -H "Accept-Language: en-US,en;q=0.9" -A "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36" "$1" -o "$2.html"
python3 - "$2" <<'PY'
import sys,re,html
t=open(sys.argv[1]+'.html',errors='ignore').read()
t=re.sub(r'(?s)<(script|style)[^>]*>.*?</\1>','',t)
t=re.sub(r'</(p|tr|div|li|h\d)>','\n',t)
t=re.sub(r'<a [^>]*href="([^"]+)"[^>]*>',r' [\1] ',t)
t=re.sub(r'<[^>]+>',' ',t);t=html.unescape(t);t=re.sub(r'[ \t]+',' ',t);t=re.sub(r'\n\s*\n+','\n',t)
open(sys.argv[1]+'.txt','w').write(t); print(sys.argv[1],len(t))
PY
