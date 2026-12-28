import numpy as np, soundfile as sf
def st(fn):
    y,sr=sf.read(fn); m=y.mean(1)
    hop=sr//20; db=np.array([20*np.log10(np.sqrt(np.mean(m[i:i+hop]**2))+1e-9) for i in range(0,len(m)-hop,hop)])
    g=m[int(11.7*sr):int(12.8*sr)]
    return dict(peak=20*np.log10(np.abs(y).max()), gap_rms=20*np.log10(np.sqrt(np.mean(g**2))), p10=np.percentile(db,10), p95=np.percentile(db,95))
for f in ['orig.wav','clean.wav']: print(f,{k:round(v,1) for k,v in st(f).items()})
