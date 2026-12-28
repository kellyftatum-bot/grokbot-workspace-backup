import importlib.util,sys,io,contextlib
spec=importlib.util.spec_from_file_location('e','/workspace/tiktok/work_oct8_14/py/engine.py'); E=importlib.util.module_from_spec(spec); spec.loader.exec_module(E)
s=importlib.util.spec_from_file_location('s',sys.argv[1]); S=importlib.util.module_from_spec(s); s.loader.exec_module(S)
b=E.Build(S.SPEC)
with contextlib.redirect_stdout(io.StringIO()) as o: b.plan()
print(o.getvalue().splitlines()[0]); print([l for l in o.getvalue().splitlines() if 'WARN' in l])
W=b.words
print('top output pauses', sorted(((round(W[i+1]['os']-W[i]['oe'],2),W[i+1]['w']) for i in range(len(W)-1)),reverse=True)[:10])
# segment boundary candidates with kinds
segs=b.segs
print('A/B boundaries:',[(W[sg['i']]['w'],W[sg['i']-1]['w'],a['kind']+'>'+sg['kind'],round(W[sg['i']]['s']-W[sg['i']-1]['e'],2)) for a,sg in zip(segs,segs[1:]) if a['kind']!=sg['kind']])
