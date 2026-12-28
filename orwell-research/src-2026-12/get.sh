#!/bin/bash
# usage: get.sh 81 4 405  -> current version text to <t>-<c>-<s>.txt
t=$1; c=$2; s=$3
page="https://le.utah.gov/xcode/Title$t/Chapter$c/$t-$c-S$s.html"
v=$(curl -skL "$page" | grep -oP 'versionDefault="\K[^"]+')
curl -skL "https://le.utah.gov/xcode/Title$t/Chapter$c/$v.html" | python3 -c "import sys,re,html;t=sys.stdin.read();t=re.sub(r'</(p|tr|div|li|h\d)>','\n',t);t=re.sub(r'<[^>]+>',' ',t);t=html.unescape(t);t=re.sub(r'[ \t]+',' ',t);print(re.sub(r'\n\s*\n+','\n',t))" > "$t-$c-$s.txt"
echo "$t-$c-$s $v $(wc -c < $t-$c-$s.txt)"
