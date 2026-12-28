#!/bin/bash
# usage: sec.sh 81 9 204  -> writes all versions
t=$1; c=$2; s=$3
page="https://le.utah.gov/xcode/Title$t/Chapter$c/$t-$c-S$s.html"
raw=$(curl -skL "$page")
echo "$raw" | grep -oP "\['C[^']+\.html','[^']+'" | while IFS= read -r line; do
  f=$(echo "$line" | grep -oP "C[^']+\.html"); label=$(echo "$line" | grep -oP ",'\K[^']+")
  out="txt/$t-$c-$s__${f%.html}.txt"
  curl -skL "https://le.utah.gov/xcode/Title$t/Chapter$c/$f" | python3 -c "import sys,re,html;t=sys.stdin.read();t=re.sub(r'</(p|tr|div|li|h\d)>','\n',t);t=re.sub(r'<[^>]+>',' ',t);t=html.unescape(t);t=re.sub(r'[ \t]+',' ',t);print(re.sub(r'\n\s*\n+','\n',t))" > "$out"
  echo "$t-$c-$s | $label | $f | $(wc -c < $out)"
done
