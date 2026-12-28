#!/bin/bash
# usage: getsec.sh Title76/Chapter12 76-12-S202
p=$1; s=$2
curl -skL -A "Mozilla/5.0" "https://le.utah.gov/xcode/$p/$s.html" -o /tmp/s.html
v=$(rg -o 'versionDefault="([^"]*)"' -r '$1' /tmp/s.html)
echo "### $s version=$v"
curl -skL -A "Mozilla/5.0" "https://le.utah.gov/xcode/$p/$v.html" | python3 -c "
import sys,re,html;t=sys.stdin.read();t=re.sub(r'<(br|/tr|/p|/div)[^>]*>','\n',t);t=html.unescape(re.sub(r'<[^>]+>',' ',t));t=re.sub(r'[ \t]+',' ',t);t=re.sub(r'\n\s*\n+','\n',t)
i=t.find('Effective');print(t[max(0,i-200):])" | sed '/Download Options/q' 
