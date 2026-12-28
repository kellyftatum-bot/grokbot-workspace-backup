import json,base64,re,os
D='/workspace/portfolio-deck/'
s=open(D+'src/deck-togohealth.tpl.html').read()
imgs=json.load(open(D+'tools/imgs.json'))
s=re.sub(r'\{\{IMG:([\w-]+)\}\}',lambda m:imgs[m.group(1)],s)
s=re.sub(r'\{\{FONT:([\w-]+)\}\}',lambda m:'data:font/woff2;base64,'+base64.b64encode(open(D+'tools/'+m.group(1)+'.woff2','rb').read()).decode(),s)
assert '{{' not in s
out=D+'kelly-ferguson-togohealth-v1.html'; open(out,'w').write(s); print(out,os.path.getsize(out))
t=re.sub(r'data:[\w/+.-]+;base64,[A-Za-z0-9+/=]+','DATAURI',s)
for pat in [r'grok',r'\bai\b',r'bot',r'llm',r'chatgpt',r'claude',r'bonneville',r'\bbec\b',r'hipaa',r'grok\.me',r'assistant',r'artificial']:
  print(pat, [t[max(0,m.start()-30):m.end()+30] for m in re.finditer(pat,t,re.I)])
