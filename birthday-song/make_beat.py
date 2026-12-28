import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
sr=44100; bpm=90; beat=60/bpm; bar=4*beat
vocal_len=sf.info('vocal_processed.wav').duration
intro_bars=2
nbars=int(np.ceil((intro_bars*bar+vocal_len+bar*1.5)/bar))
N=int(nbars*bar*sr)+sr
out=np.zeros(N)
rng=np.random.default_rng(7)
def lp(x,f,o=2): return sosfilt(butter(o,f,'low',fs=sr,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=sr,output='sos'),x)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
def add(sig,t,g=1.0):
    i=int(t*sr); j=min(N,i+len(sig)); out[i:j]+=g*sig[:j-i]
# kick
t=np.arange(int(0.45*sr))/sr
f=45+75*np.exp(-t*30); kick=np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*7)
kick+=0.3*lp(rng.standard_normal(len(t)),2000)*np.exp(-t*120)
# snare (soft, laid-back)
t=np.arange(int(0.3*sr))/sr
snare=0.6*bp(rng.standard_normal(len(t)),1200,6000)*np.exp(-t*18)+0.4*np.sin(2*np.pi*190*t)*np.exp(-t*25)
# hat
t=np.arange(int(0.06*sr))/sr
hat=hp(rng.standard_normal(len(t)),7000)*np.exp(-t*70)
swing=0.08*beat
kick_pat=[0,1.75,2.5]   # beats within bar
for b in range(nbars):
    t0=b*bar
    for k in kick_pat: add(kick,t0+k*beat,0.9)
    for s in [1,3]: add(snare,t0+s*beat+0.012,0.55)
    for e in range(8):
        add(hat,t0+e*beat/2+(swing if e%2 else 0),0.18 if e%2 else 0.26)
# chords: Cm9 | Cm9 | Fm9 | Fm9 ; bass roots
def midi(n): return 440*2**((n-69)/12)
chords=[[48,51,55,58,62],[48,51,55,58,62],[53,56,60,63,67],[53,56,60,63,67]]
roots=[36,36,41,41]
for b in range(nbars):
    t0=b*bar; c=chords[b%4]; r=roots[b%4]
    # pad (electric-piano-ish)
    L=int(bar*sr); t=np.arange(L)/sr
    env=np.minimum(1,t/0.04)*np.exp(-t*0.6)
    pad=sum(np.sin(2*np.pi*midi(n)*t)+0.25*np.sin(2*np.pi*2*midi(n)*t)*np.exp(-t*3) for n in c)
    pad*=env*(1+0.15*np.sin(2*np.pi*4.5*t))
    add(pad/len(c),t0,0.22)
    # bass: root on 1, root on 2.5, fifth on 3.5 (smooth sine+tri)
    for pos,n,dur in [(0,r,1.4),(1.75,r,0.6),(2.5,r,0.8),(3.5,r+7 if b%2 else r+10,0.45)]:
        L=int(dur*beat*sr); t=np.arange(L)/sr
        env=np.minimum(1,t/0.01)*np.minimum(1,(L/sr-t)/0.05)
        x=np.sin(2*np.pi*midi(n)*t)+0.2*np.sin(2*np.pi*2*midi(n)*t)
        add(x*env,t0+pos*beat,0.45)
out=lp(out,9000)
# fade out last bar
fl=int(bar*sr); out[-fl:]*=np.linspace(1,0,fl)
# fade in first beat a touch
out/=np.max(np.abs(out))*1.12
sf.write('beat.wav',out.astype(np.float32),sr)
print('bars',nbars,'dur',N/sr,'intro_s',intro_bars*bar)
