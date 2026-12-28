import sys,json
from le import *
def go(title,chap,s,maxc=5000):
    o,b=sec(title,chap,s)
    i=b.find('Effective')
    body=b[b.find(f'{title}-{chap}-{s}'):] if f'{title}-{chap}-{s}' in b else b
    # strip trailing nav
    j=body.find('<< Previous Section')
    if j>0: body=body[:j]
    open(f'le_cache/{title}-{chap}-{s}.txt','w').write(json.dumps(o)+'\n'+body)
    print('#####',title,chap,s,o.get('url'),o.get('label'),[v[0] for v in o.get('versions',[])])
    print(body[:maxc])
if __name__=='__main__':
    for a in sys.argv[1:]:
        t,c,s=a.split('/'); go(t,c,s)
