#!/bin/bash
one(){ d=$1; f=raw/$(echo $d | tr '/:' '__').html
  r=$(curl -sL -m 20 -A "Mozilla/5.0 (iPhone)" -o $f -w "%{http_code} %{url_effective}" "https://$d" 2>/dev/null); e=$?
  [ $e -ne 0 ] && { r2=$(curl -skL -m 15 -o $f -w "%{http_code}" "https://$d" 2>/dev/null); r="curlexit=$e insecure=$r2"; }
  vp=$(grep -ci 'name=["'"'"']\?viewport' $f 2>/dev/null)
  cy=$(grep -oiE '(©|&copy;|&#169;|copyright)[^<]{0,40}(19|20)[0-9]{2}' $f 2>/dev/null | grep -oE '(19|20)[0-9]{2}' | sort -u | tr '\n' ',')
  fl=$(grep -ciE '\.swf|shockwave' $f 2>/dev/null); tb=$(grep -oi '<table' $f 2>/dev/null | wc -l)
  gen=$(grep -oiE 'name="generator" content="[^"]*"' $f 2>/dev/null|head -1)
  echo "$d | $r | vp=$vp | copy=$cy | flash=$fl | tables=$tb | bytes=$(wc -c <$f 2>/dev/null) | $gen"; }
export -f one
printf "%s\n" "$@" | xargs -P 12 -I{} bash -c 'one {}'
