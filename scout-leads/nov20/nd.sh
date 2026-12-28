#!/bin/bash
s=$1; f=/workspace/scout-leads/nov20/$s.html
[ -s $f ] || curl -sL -m 25 -A "Mozilla/5.0 (Macintosh)" -o $f "https://nextdoor.com/pages/$s/"
n=$(grep -oE '"name":"[^"]*"' $f | head -1)
em=$(grep -oE '"contactEmail":"[^"]*"' $f | sort -u | tr '\n' ' ')
ws=$(grep -oE '"websiteUrl":"[^"]*"' $f | sort -u | tr '\n' ' ')
ow=$(grep -oE '"owner":(null|\{)' $f | head -1)
cl=$(grep -oiE 'Is this your business\?' $f | head -1)
ph=$(grep -oE '"phone":"[^"]*"' $f | head -1)
echo "$s | $ph | $em | $ws | $ow | $cl"
