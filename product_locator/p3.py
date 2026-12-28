import pdfplumber,glob,re,json,collections
cols=['Dealer','City','State','Phone','Miles','Model','Serial','Invoice#','Amt','Shipped','*Status','Age']
recs=[];issues=[]
for f in sorted(glob.glob('*.pdf')):
  pdf=pdfplumber.open(f)
  hdr=None
  for pi,p in enumerate(pdf.pages):
    ws=p.extract_words()
    h={}
    for w in ws:
      if w['text'] in cols and w['text'] not in h and w['top']>100 and (w['text']!='Model' or 'City' in h or True):
        pass
    # header row: line containing 'City' and 'Serial'
    cy=[w for w in ws if w['text']=='City']
    if cy:
      y=cy[0]['top']
      row=[w for w in ws if abs(w['top']-y)<3]
      h={w['text']:w['x0'] for w in row}
      h['Dealer']=0
      hdr=(h,y)
    if not hdr: issues.append((f,pi,'no header'));continue
    h,hy=hdr; top0=hy+10 if cy else 0
    order=sorted([(x,k) for k,x in h.items() if k in cols])
    def col(x):
      c=order[0][1]
      for xx,k in order:
        if x>=xx-6:c=k
      return c
    body=[w for w in ws if w['top']>top0 and not re.search(r'abbreviation|IMMED|AVAIL:|UNAVL:|Previous|Return|Print|Back',w['text'])]
    anchors=sorted([w['top'] for w in body if re.fullmatch(r'9\d{9}',w['text'])])
    if not anchors: continue
    stop=min([w['top'] for w in ws if w['text']=='*Status' and w['top']>anchors[-1]]+[1e9])
    for i,a in enumerate(anchors):
      lo=(anchors[i-1]+a)/2 if i else top0
      hi=(anchors[i+1]+a)/2 if i+1<len(anchors) else min(stop,a+60)
      g=collections.defaultdict(list)
      for w in sorted(body,key=lambda w:(round(w['top']),w['x0'])):
        if lo<=w['top']<hi: g[col(w['x0'])].append(w['text'])
      r={k:' '.join(v) for k,v in g.items()}
      r['line']=' '.join(w['text'] for w in sorted(body,key=lambda w:w['x0']) if abs(w['top']-a)<4 and w['x0']<h.get('Phone',999)-4)
      r['model']=r.get('Model','').replace('- ','-').replace(' ','')
      r['file']=f;r['page']=pi+1
      recs.append(r)
json.dump(recs,open('recs.json','w'),indent=1)
print(len(recs),issues)

CM={'Sandy':'Sandy','Springville':'Springville','Washington':'St. George'}
import collections
c=collections.Counter()
for r in recs:
  l=r['line']; st=None
  for k,v in CM.items():
    if k in l: st=v
  r['store']=st; c[l]+=1
print(c)
json.dump(recs,open('recs.json','w'),indent=1)
