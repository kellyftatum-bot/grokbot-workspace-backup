import re,json,subprocess,sys
h=open(sys.argv[1]).read()
d=json.loads(re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>',h,re.S).group(1))
found={}
def walk(o):
    if isinstance(o,dict):
        sc=o.get('styleColor'); sizes=o.get('sizes')
        if sc and isinstance(sizes,list):
            m={}
            for s in sizes:
                lab=s.get('label')
                for g in s.get('gtins',[]) or []:
                    if isinstance(g,dict) and g.get('gtin'): m[g['gtin']]=lab
            found[sc]=(o.get('colorDescription'),m,(o.get('prices') or {}))
        for v in o.values(): walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
walk(d)
for sc,(cd,m,p) in found.items():
    out=subprocess.run(['curl','-s','-m','20','-H','nike-api-caller-id: com.nike.commerce.nikedotcom.web',f'https://api.nike.com/deliver/available_gtins/v3?filter=styleColor({sc})&filter=merchGroup(US)'],capture_output=True,text=True).stdout
    try: a=json.loads(out)
    except: print(sc,'bad'); continue
    objs=a.get('objects',[])
    res=sorted((str(m.get(g.get('gtin'))),g.get('available'),g.get('level')) for g in objs)
    print(sc,cd,p.get('currentPrice'),p.get('initialPrice'),res)
