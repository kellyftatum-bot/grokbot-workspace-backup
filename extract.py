import re,html,sys
d=open(sys.argv[1]).read()
d2=re.sub(r'<(script|style|svg)[^>]*>.*?</\1>','',d,flags=re.S)
t=re.sub(r'<[^>]+>','\n',d2); t=html.unescape(t)
lines=[l.strip() for l in t.split('\n') if l.strip()]
print('\n'.join(lines))
