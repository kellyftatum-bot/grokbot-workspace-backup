import json,sys,subprocess,re
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
dom=sys.argv[1]; title_re=re.compile(sys.argv[2],re.I); var_re=re.compile(sys.argv[3],re.I) if len(sys.argv)>3 and sys.argv[3] else None
allp=[]
for page in range(1,15):
    out=subprocess.run(['curl','-sL','--max-time','25','-A',UA,f'https://{dom}/products.json?limit=250&page={page}'],capture_output=True,text=True).stdout
    try: ps=json.loads(out)['products']
    except: break
    if not ps: break
    allp+=ps
for p in allp:
    text=p['title']+' '+' '.join(p.get('tags',[]))+' '+p.get('product_type','')
    if not title_re.search(p['title']): continue
    av=[(v['title'],v['price']) for v in p['variants'] if v['available'] and (not var_re or var_re.search(v['title']))]
    if av: print(p['title'],'|',f'https://{dom}/products/{p["handle"]}','|',av[:10])
print('total',len(allp),file=sys.stderr)
