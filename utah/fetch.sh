#!/bin/bash
# usage: fetch.sh Title81/Chapter9/81-9.html
p="$1"; dir=$(dirname "$p")
v=$(curl -skL "https://le.utah.gov/xcode/$p" | grep -oP 'var versionDefault="\K[^"]+')
curl -skL "https://le.utah.gov/xcode/$dir/$v.html" | python3 -c "import sys,re,html;t=sys.stdin.read();t=re.sub(r'<[^>]+>',' ',t);print(re.sub(r'\s+',' ',html.unescape(t)))"
echo "[version: $v]"
