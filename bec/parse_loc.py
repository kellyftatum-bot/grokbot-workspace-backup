import re,glob,os,csv,html
from xml.etree import ElementTree as ET
rows=[];bad=[]
for fp in sorted(glob.glob('locx/*.html')):
    fn=os.path.basename(fp).replace('.html','.pdf')
    t=open(fp).read()
    t=t[t.find('<doc>'):t.find('</doc>')+6]
    doc=ET.fromstring(t)
    for pi,pg in enumerate(doc.iter('{http://www.w3.org/1999/xhtml}page') or doc.iter('page'),1):pass
    pages=[e for e in doc.iter() if e.tag.endswith('page')]
    cols=None
    for pi,pg in enumerate(pages,1):
        W=[(float(w.get('xMin')),float(w.get('yMin')),float(w.get('xMax')),html.unescape(w.text or '')) for w in pg if w.tag.endswith('word')]
        hdr={w[3]:w[0] for w in W if w[3] in('City','State','Phone','Miles','Model','Serial','Invoice#','Amt','Shipped','*Status','Age')}
        # header row: need Serial and Invoice#
        hs=[w for w in W if w[3]=='Serial']
        if hs:
            y0=hs[0][1]
            row=[w for w in W if abs(w[1]-y0)<15]
            cols={w[3]:w[0] for w in row}
            cols['Model']=[w[0] for w in W if w[3]=='Model' and abs(w[1]-y0)<15][0]
            starty=y0+5
        else: starty=0
        if not cols: bad.append((fn,pi,'no header'));continue
        order=['Dealer','City','State','Phone','Miles','Model','Serial','Invoice#','Amt','Shipped','*Status','Age']
        xs={'Dealer':0}; xs.update({k:cols[k] for k in order[1:] if k in cols})
        bounds=sorted(xs.items(),key=lambda x:x[1])
        mids=[(k,(bounds[i-1][1]+v)/2 if i else -1) for i,(k,v) in enumerate(bounds)]
        def col(x):
            c='Dealer'
            for k,v in mids:
                if x>=v: c=k
            return c
        anchors=sorted([w for w in W if w[1]>starty and re.fullmatch(r'[A-Z0-9]{10,17}',w[3]) and re.search(r'[A-Z]',w[3]) and re.search(r'\d',w[3]) and col(w[0])=='Serial'],key=lambda w:w[1])
        for i,a in enumerate(anchors):
            top=(anchors[i-1][1]+a[1])/2 if i else a[1]-30
            bot=(anchors[i+1][1]+a[1])/2 if i+1<len(anchors) else a[1]+30
            rec={k:[] for k in order}
            for w in sorted(W,key=lambda w:(w[1],w[0])):
                if top<=w[1]<bot and w[1]>starty: rec[col(w[0])].append(w[3])
            r={k:' '.join(v) for k,v in rec.items()}
            r['Model']=r['Model'].replace(' ','').replace('- ','-')
            r['Shipped']=r['Shipped'].replace(' ','')
            r['Phone']=r['Phone'].replace(' ','')
            r.update(src_file=fn,page=pi,y=round(a[1]))
            rows.append(r)
with open('locator_parsed.csv','w',newline='') as f:
    w=csv.DictWriter(f,fieldnames=['src_file','page','y','Dealer','City','State','Phone','Miles','Model','Serial','Invoice#','Amt','Shipped','*Status','Age']);w.writeheader();w.writerows(rows)
print(len(rows),bad)
