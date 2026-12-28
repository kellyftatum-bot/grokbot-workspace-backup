import sys,json,subprocess,numpy as np
name,script=sys.argv[1],sys.argv[2]; W='/workspace/tiktok/work_oct8_14'
out=f'/tmp/{name}_finalfa.json'
subprocess.run([sys.executable,f'{W}/py/fa.py',f'/workspace/tiktok/videos/{name}_phone.mp4',script,out],check=True,capture_output=True)
fa=json.load(open(out))['words']; pl=json.load(open(f'{W}/build/{name}/plan.json'))['words']
assert len(fa)==len(pl),(len(fa),len(pl))
d=np.array([f['s']-p['os'] for f,p in zip(fa,pl)])
sc=np.array([f['sc'] for f in fa])
print(f"{name}: {len(fa)} words; final-audio forced-align vs caption timing: median {np.median(d):+.3f}s, mean|d| {np.mean(np.abs(d)):.3f}s, max|d| {np.max(np.abs(d)):.3f}s ({fa[int(np.argmax(np.abs(d)))]['w']}); words off >0.15s: {int((np.abs(d)>0.15).sum())}; mean align score {sc.mean():.3f}; low-score words {[ (f['w'],round(f['s'],1)) for f in fa if f['sc']<0.3]}")
