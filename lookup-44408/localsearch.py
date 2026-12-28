import os,zipfile,re,subprocess,sys,io
roots=sys.argv[1:]
pats={'44408':re.compile(r'44408'),'4440x':re.compile(r'4440\d'),'44480':re.compile(r'44480')}
def scan(label,data):
    t=data.decode('utf-8','ignore')
    for k,p in pats.items():
        ms=list(p.finditer(t))
        if ms and k!='4440x' or (ms and k=='4440x'):
            ctxs=[]
            for m in ms[:4]:
                c=t[max(0,m.start()-120):m.end()+120]
                c=re.sub(r'<[^>]+>',' ',c)
                ctxs.append(re.sub(r'\s+',' ',c))
            print(f'[{k}] {label} ({len(ms)} hits) ::', ' || '.join(ctxs)[:700])
for root in roots:
  for dp,dn,fn in os.walk(root):
    if any(x in dp for x in ('node_modules','site-packages','.git')): continue
    for f in fn:
        p=os.path.join(dp,f)
        ext=f.lower().rsplit('.',1)[-1]
        try:
          if ext in ('xlsx','xlsm'):
            with zipfile.ZipFile(p) as z:
              for n in z.namelist():
                if n.endswith('.xml') and ('sharedStrings' in n or 'worksheets/sheet' in n or 'comments' in n.lower()):
                  scan(p+'::'+n,z.read(n))
          elif ext=='pdf':
            out=subprocess.run(['pdftotext','-layout',p,'-'],capture_output=True,timeout=60).stdout
            scan(p,out)
          elif ext in ('csv','txt','json','tsv'):
            if os.path.getsize(p)<50_000_000: scan(p,open(p,'rb').read())
        except Exception as e:
          print('ERR',p,e)
