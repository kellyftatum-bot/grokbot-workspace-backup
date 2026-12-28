import json,re,sys
W='/workspace/tiktok/work_oct8_14'
import os
ASSDIR=os.environ.get('ASSDIR')
def tt(s): h,m,x=s.split(':'); return int(h)*3600+int(m)*60+float(x)
norm=lambda x: re.sub(r"[^a-z0-9']",'',x.lower().replace('’',"'"))
for name in sys.argv[1:]:
    spec=open(f'{W}/specs/{name}.py').read(); wf=re.search(r"words=f'\{W\}/(heygen/[^']+)'",spec).group(1)
    words=json.load(open(f'{W}/{wf}'))['words']
    plan=json.load(open(f'{W}/build/{name}/plan.json'))['words']
    ass=open(sys.argv[0].replace('capcheck.py','') and (ASSDIR or f'{W}/build/{name}')+f'/{name}.ass').read()
    ev=[]
    for a,b,txt in re.findall(r'Dialogue: 0,([\d:.]+),([\d:.]+),Cap,,0,0,0,,(.*)',ass):
        t=re.sub(r'\{[^}]*\}','',txt).replace(chr(92)+'N',' '); ev.append((tt(a),tt(b),t))
    at=[norm(w) for e in ev for w in e[2].split()]
    wt=[norm(w['w']) for w in words]
    print(f'== {name}: words.json {len(wt)} | plan words {len(plan)} | ass words {len(at)} | events {len(ev)}')
    import difflib
    sm=difflib.SequenceMatcher(None,wt,at,autojunk=False)
    for op,i1,i2,j1,j2 in sm.get_opcodes():
        if op!='equal': print('  DIFF',op,wt[i1:i2],at[j1:j2])
    short=[(round(a,2),round(b-a,2),t) for a,b,t in ev if b-a<0.5]
    print('  events shown <0.5s:',len(short)); [print('    ',x) for x in short]
    gaps=[(round(ev[i][1],2),round(ev[i+1][0],2)) for i in range(len(ev)-1) if ev[i+1][0]-ev[i][1]>0.01]
    print('  blank gaps:',gaps)
