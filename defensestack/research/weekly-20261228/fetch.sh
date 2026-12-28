#!/bin/bash
# usage: fetch.sh URL name
UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
code=$(curl -s -L -m 40 -A "$UA" -o "pages/$2.raw" -w "%{http_code} %{url_effective}" "$1")
python3 - "pages/$2" <<'PY'
import re,html,sys
b=sys.argv[1]
raw=open(b+'.raw','rb').read()
if raw[:4]==b'%PDF':
    import subprocess; subprocess.run(['pdftotext','-layout',b+'.raw',b+'.txt']); print('pdf')
else:
    t=raw.decode('utf8','ignore')
    t=re.sub(r'<script.*?</script>|<style.*?</style>','',t,flags=re.S|re.I);t=html.unescape(re.sub(r'<[^>]+>',' ',t));t=re.sub(r'\s+',' ',t)
    open(b+'.txt','w').write(t)
PY
echo "$code  $1  -> pages/$2.txt ($(wc -c < pages/$2.txt) chars)"
