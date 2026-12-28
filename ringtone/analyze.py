import numpy as np, librosa, soundfile as sf
y,sr=sf.read('orig.wav'); m=y.mean(1)
print('dur',len(m)/sr,'peak dBFS',20*np.log10(np.abs(y).max()))
hop=sr//10
rms=np.array([np.sqrt(np.mean(m[i:i+hop]**2)) for i in range(0,len(m)-hop,hop)])
db=20*np.log10(rms+1e-9)
print('RMS per 0.5s:'); print(' '.join(f'{v:.0f}' for v in db[::5]))
# quietest 1s window
w=10; s=np.convolve(db,np.ones(w)/w,'valid'); i=s.argmin(); print('quietest 1s at',i/10,'s',s[i])
print('pctiles',np.percentile(db,[5,10,50,90]))
tempo,beats=librosa.beat.beat_track(y=m.astype(np.float32),sr=sr); print('tempo',tempo)
# spectrum of quietest region
seg=m[int(i/10*sr):int(i/10*sr)+sr]
S=np.abs(np.fft.rfft(seg*np.hanning(len(seg)))); f=np.fft.rfftfreq(len(seg),1/sr)
for lo,hi in [(0,60),(60,150),(150,400),(400,1000),(1000,3000),(3000,8000),(8000,16000),(16000,24000)]:
    k=(f>=lo)&(f<hi); print(lo,hi,20*np.log10(np.sqrt(np.mean(S[k]**2))+1e-9))
pk=np.argsort(S[(f>20)&(f<2000)])[-10:]; ff=f[(f>20)&(f<2000)]; print('peaks quiet',sorted(ff[pk].round(1)))
# full spectral centroid / pitch
f0,vf,vp=librosa.pyin(m[::4].astype(np.float32),fmin=60,fmax=1000,sr=sr//4)
print('voiced frac',np.mean(vf),'median f0',np.nanmedian(f0))
on=librosa.onset.onset_detect(y=m.astype(np.float32),sr=sr,units='time'); print('onsets',len(on),on[:40].round(2))
