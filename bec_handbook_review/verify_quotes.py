import re,sys
raw=open('handbook.txt').read().split('\f')
def norm(s):
    s=s.replace('\u2019',"'").replace('\u2018',"'").replace('\u201c','"').replace('\u201d','"').replace('\u2013','-').replace('\u2014','-').replace('\u2022',' ').replace('\uf0b7',' ').replace('\uf0a7',' ').replace('\u2192','->')
    return s
pages={}
for i,p in enumerate(raw,1):
    lines=[re.sub(r'\s+',' ',l).strip() for l in p.split('\n')]
    lines=[l for l in lines if l and not l.startswith('BONNE VI LLE') and not re.match(r'Page \d+ of 79',l)]
    t=''
    for l in lines:
        if t.endswith('-'): t+=l
        else: t+=' '+l
    t=norm(t)
    t=re.sub(r'[^\w$%.,;:()\'"/&-]+',' ',t) # drop odd glyphs
    pages[i]=re.sub(r'\s+',' ',t).strip()
def clean(s):
    s=norm(s); s=re.sub(r'[^\w$%.,;:()\'"/&-]+',' ',s); return re.sub(r'\s+',' ',s).strip()
md=open('review.md').read()
bad=0;n=0
for m in re.finditer(r'^\s*> "(.+)" \(p\. (\d+)\)\s*$',md,flags=re.M):
    q,pg=m.group(1),int(m.group(2)); n+=1
    frags=[clean(f) for f in re.split(r'\[\.\.\.\]',q)]
    for f in frags:
        f=f.strip(' .')
        if f and f not in pages[pg]:
            # allow page+1/-1 if quote spans a page break
            alt=[p for p in (pg-1,pg+1) if p in pages and f in pages[p]]
            joined=pages[pg]+' '+pages.get(pg+1,'')
            if f in joined: continue
            bad+=1; print('FAIL p',pg,'|',f[:140],'| found on',alt or [k for k,v in pages.items() if f in v])
print('checked',n,'bad',bad)
