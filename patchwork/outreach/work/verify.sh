#!/bin/bash
# per URL: DoH status, curl -sI https, curl -sI http, RDAP status for apex
u="$1"; h=$(echo "$u" | sed -E 's#^https?://##I; s#/.*##; s#\?.*##' | tr 'A-Z' 'a-z'); apex=$(echo $h | sed -E 's/^www\.//')
doh=$(curl -s -m 10 "https://dns.google/resolve?name=$h&type=A" | python3 -c "import json,sys;j=json.load(sys.stdin);print({0:'NOERROR',2:'SERVFAIL',3:'NXDOMAIN'}.get(j['Status'],j['Status']),','.join(a['data'] for a in j.get('Answer',[]) if a['type']==1) or '(no A)')" 2>/dev/null)
tld=${apex##*.}
case $tld in com|net) rd="https://rdap.verisign.com/$tld/v1/domain/$apex";; org) rd="https://rdap.publicinterestregistry.org/rdap/domain/$apex";; *) rd="https://rdap.org/domain/$apex";; esac
rdap=$(curl -s -m 15 -L "$rd" -w '\n%{http_code}' | python3 -c "
import sys,json
t=sys.stdin.read().rsplit('\n',1); code=t[-1]
try:
  j=json.loads(t[0]); ev={e['eventAction']:e['eventDate'][:10] for e in j.get('events',[])}; print('RDAP',code,'status=',','.join(j.get('status',[])),'exp=',ev.get('expiration'),'reg=',ev.get('registration'))
except Exception: print('RDAP',code,'(not registered)' if code=='404' else '')" 2>/dev/null)
s1=$(curl -sI -m 15 -A "Mozilla/5.0" "https://$h/" 2>&1 | head -1 | tr -d '\r')
e1=$(curl -sS -o /dev/null -m 15 -A "Mozilla/5.0" "https://$h/" 2>&1 | head -1)
s2=$(curl -sI -m 15 -A "Mozilla/5.0" "http://$h/" 2>&1 | grep -iE '^(HTTP|location)' | head -2 | tr -d '\r' | tr '\n' ' ')
echo "$u || host=$h || DoH=$doh || $rdap || https: ${s1:-none} ${e1} || http: $s2"
