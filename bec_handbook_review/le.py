import sys,re,html,subprocess,json,os
def get(u):
    return subprocess.run(['curl','-sL','-A','Mozilla/5.0',u],capture_output=True,text=True).stdout
def txt(t):
    b=re.sub(r'<script.*?</script>|<style.*?</style>','',t,flags=re.S)
    b=re.sub(r'<[^>]+>','\n',b); b=html.unescape(b); return re.sub(r'\n\s*\n+','\n',b)
def sec(title,chap,s):
    # s like "5" or "5.5"
    sp=f'https://le.utah.gov/xcode/Title{title}/Chapter{chap}/{title}-{chap}-S{s}.html'
    t=get(sp)
    m=re.search(r'versionArr\s*=\s*\[(.*?)\];',t,flags=re.S)
    vers=re.findall(r"\['([^']+)','([^']*)','([^']*)'\]",m.group(1)) if m else []
    cur=[v for v in vers if 'urrent' in v[1]]
    out={'page':sp,'versions':[(v[0],v[1]) for v in vers]}
    if not vers: out['err']='no versions'; return out,''
    f=(cur[0] if cur else vers[0])[0]
    vu=f'https://le.utah.gov/xcode/Title{title}/Chapter{chap}/{f}'
    vt=get(vu)
    out['url']=vu; out['label']=(cur[0] if cur else vers[0])[1]
    b=txt(vt)
    i=b.find(f'{title}-{chap}-')
    return out,b
if __name__=='__main__':
    title,chap,s=sys.argv[1:4]
    o,b=sec(title,chap,s)
    print(json.dumps(o,indent=0))
    i=b.find('Effective')
    print(b[b.find('Section'):][:int(sys.argv[4]) if len(sys.argv)>4 else 6000])
