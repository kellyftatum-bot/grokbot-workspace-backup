import sys,subprocess as sp,numpy as np
f,x,y,w,h=sys.argv[1],*map(int,sys.argv[2:6])
fps=sys.argv[6] if len(sys.argv)>6 else '25'
raw=sp.run(['ffmpeg','-v','error','-i',f,'-vf',f'crop={w}:{h}:{x}:{y},format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.uint8).reshape(-1,h,w).astype(float);d=np.abs(np.diff(a,axis=0)).mean((1,2))
np.save(f.split('/')[-1]+'.npy',d);fr=float(fps)
for s in np.arange(0,len(d)/fr,0.5):
    seg=d[int(s*fr):int((s+0.5)*fr)];print(f"{s:5.1f} mean {seg.mean():.2f} min {seg.min():.2f} zeros {(seg<0.3).sum()}")
