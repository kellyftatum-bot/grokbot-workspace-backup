# distribute padding to safe gaps (inside B-roll or at A<->B / B<->B boundaries) so no pause exceeds CAP
import importlib.util,sys,io,contextlib,json
spec=importlib.util.spec_from_file_location('e','/workspace/tiktok/work_oct8_14/py/engine.py'); E=importlib.util.module_from_spec(spec); spec.loader.exec_module(E)
s=importlib.util.spec_from_file_location('s',sys.argv[1]); S=importlib.util.module_from_spec(s); s.loader.exec_module(S)
CAP=float(sys.argv[2]) if len(sys.argv)>2 else 0.95
sp=S.SPEC; sp['inserts']={}
b=E.Build(sp)
with contextlib.redirect_stdout(io.StringIO()): b.plan()
W=b.words; segs=b.segs
kind=[None]*len(W)
for a,nx in zip(segs,segs[1:]+[None]):
    for k in range(a['i'], nx['i'] if nx else len(W)): kind[k]=a['kind']
start=set(sg['i'] for sg in segs)
lead=W[0]['s']; end_r=min(b.rdur, W[-1]['e']+sp.get('tail',0.45)); need=62.0-(end_r-max(0,lead-0.04))
cands=[]
for k in range(len(W)-1):
    g=W[k+1]['s']-W[k]['e']
    safe=(kind[k]=='B' and kind[k+1]=='B') or (k+1 in start and kind[k]!=kind[k+1])
    ch=W[k]['w'].rstrip('"”')[-1]
    cp=CAP if ch in '.?!:' else (0.45 if ch in ',;' else 0)
    if safe and g>0.12 and cp: cands.append((k+1, max(0.0, cp-g), g))
capsum=sum(c for _,c,_ in cands)
print('need',round(need,2),'capacity',round(capsum,2))
f=min(1.0, need/capsum) if capsum else 0
ins={k: round(c*f,3) for k,c,_ in cands if c*f>0.06}
if f < 0.4:   # little padding needed: give it to the roomiest gaps (<=0.3 s each) instead of slivers
    ins={}; left=need
    for k,c,_ in sorted(cands,key=lambda x:-x[1]):
        if left<=0.01: break
        v=min(c,0.3,left); ins[k]=round(v,3); left-=v
print('inserts', {f"{k}:{W[k]['w']}":v for k,v in ins.items()}, 'sum', round(sum(ins.values()),2))
json.dump(ins, open(sys.argv[1]+'.ins.json','w'))
