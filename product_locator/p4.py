import pdfplumber,glob,re,json,collections
SER=re.compile(r'^(KBU|KBC|A5K|KBX|KBA|1[A-Z0-9])[A-Z0-9]{11,15}$')
recs=[];notes=[]
for f in sorted(glob.glob('*.pdf')):
  pdf=pdfplumber.open(f); hdr=None
  t0=pdf.pages[0].extract_text()
  sm=re.search(r'Model\s+Search Within\s*\n\s*(\S+)',t0); searched=sm.group(1) if sm else '?'
  for pi,p in enumerate(pdf.pages):
    ws=p.extract_words()
    cy=[w for w in ws if w['text']=='City' and any(v['text']=='Serial' and abs(v['top']-w['top'])<3 for v in ws)]
    if cy:
      y=cy[0]['top']; hdr0={}; hdr={w['text']:w['x0'] for w in ws if abs(w['top']-y)<8 and w['text'] not in hdr0}; top0=y+10
    else: top0=0
    h=hdr
    body=[w for w in ws if w['top']>top0]
    anchors=sorted([w for w in body if re.fullmatch(r'9\d{9}',w['text'])],key=lambda w:w['top'])
    stops=[w['top'] for w in ws if w['text']=='*Status' and w['top']>top0]
    for i,aw in enumerate(anchors):
      a=aw['top']
      lo=(anchors[i-1]['top']+a)/2 if i else top0
      hi=(anchors[i+1]['top']+a)/2 if i+1<len(anchors) else min([s for s in stops if s>a]+[a+60])
      band=sorted([w for w in body if lo<=w['top']<hi],key=lambda w:(round(w['top']),w['x0']))
      sers=[w['text'] for w in band if SER.match(w['text']) and w['x0']<aw['x0']]
      milw=[w for w in band if h['Phone']+20<=w['x0']<h['Model']+5 and re.fullmatch(r'\d+(\.\d+)?',w['text']) and abs(w['top']-a)<4]
      mil=[w['text'] for w in milw]
      sw=[w for w in band if SER.match(w['text'])]
      mx=max([w['x1'] for w in milw]+[h['Miles']+5]); sx=min([w['x0'] for w in sw]+[h['Serial']])
      mod=[w['text'] for w in band if mx<w['x0']<sx-2]
      dl=' '.join(w['text'] for w in band if w['x0']<h['Phone']-5)
      st=[w['text'] for w in band if w['x0']>h['*Status']-10 and re.fullmatch(r'IMMED|AVAIL|UNAVL',w['text'])]
      recs.append(dict(file=f,page=pi+1,searched=searched,serial=sers[0] if len(sers)==1 else '|'.join(sers),model=''.join(mod),miles=mil[0] if mil else '',dealer=dl,status=''.join(st),inv=aw['text']))
MI={'0':'Sandy','31.71':'Springville','254.32':'St. George'}
for r in recs:
  r['store']=MI.get(r['miles'])
  if r['store'] and 'Bonneville' not in r['dealer']: notes.append(('store w/o Bonneville text',r))
  if not r['store'] and 'Bonneville' in r['dealer'] and r['dealer'].count('Bonneville')==1 and not re.search(r'Black|Johnson|Hermansen|AG ',r['dealer']): notes.append(('Bonneville text no miles',r))
json.dump(recs,open('recs.json','w'),indent=1)
print(len(recs))
for n in notes: print(n)
bad=[r for r in recs if not SER.match(r['serial'])]; print('badser',len(bad)); [print(r) for r in bad]
B=[r for r in recs if r['store']]
print(len(B),collections.Counter(r['store'] for r in B))
mm=collections.Counter((r['searched'],r['model']) for r in B); 
for k,v in sorted(mm.items()): print(k,v)
print('dups',[k for k,v in collections.Counter(r['serial'] for r in recs).items() if v>1])
