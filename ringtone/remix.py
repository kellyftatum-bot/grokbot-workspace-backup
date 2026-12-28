import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
SR=44100; BPM=128.0; B=60/BPM; S16=B/4; BAR=4*B
rng=np.random.default_rng(7)
NBARS=24; TAIL=1.5
N=int((NBARS*BAR+TAIL)*SR)
def T(bar,s16=0): return bar*BAR+s16*S16
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo,hi],'bandpass',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'highpass',fs=SR,output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,f,'lowpass',fs=SR,output='sos'),x)
def add(buf,x,t,g=1.0):
    i=int(round(t*SR));
    if i>=len(buf): return
    x=x[:len(buf)-i]; buf[i:i+len(x)]+=g*x
def hz(n): return 440*2**((n-69)/12)
# ---------- source samples ----------
y,sr0=sf.read('clean.wav'); m=y.mean(1); m=resample_poly(m,SR,sr0) if sr0!=SR else m
TUNE=2**(-0.4/12)   # bawks sit ~E5+40c -> pull to E5
def chop(t,d,pre=0.008,fade=0.02):
    s=m[int((t-pre)*SR):int((t+d+0.03)*SR)].copy()
    f=int(fade*SR); s[-f:]*=np.linspace(1,0,f); s[:64]*=np.linspace(0,1,64)
    return s
def shift(s,semi):  # sampler-style resample pitch shift
    r=TUNE*2**(semi/12); idx=np.arange(0,len(s)-1,r); return np.interp(idx,np.arange(len(s)),s)
def norm(s): return s/np.abs(s).max()
BAWK=norm(chop(4.26,0.39)); BAWK2=norm(chop(1.51,0.22)); BAWK3=norm(chop(6.83,0.34))
BUK=norm(chop(2.70,0.09)); BUK2=norm(chop(9.75,0.06))
CLUCKS=chop(1.0,8.9,fade=0.3)  # rapid cluck run for breakdown
CLUCKS=CLUCKS/np.abs(CLUCKS).max()
# ---------- drums ----------
def kick():
    t=np.arange(int(0.42*SR))/SR
    f=45+110*np.exp(-t/0.035); ph=2*np.pi*np.cumsum(f)/SR
    k=np.sin(ph)*np.exp(-t/0.16); k+=0.35*np.exp(-t/0.004)*rng.standard_normal(len(t))*0.3
    return np.tanh(1.6*k)/np.tanh(1.6)
def clap():
    n=int(0.3*SR); x=np.zeros(n); t=np.arange(n)/SR
    for o in (0,0.009,0.018): 
        e=np.where(t>=o,np.exp(-(t-o)/(0.007 if o<0.018 else 0.09)),0); x+=e*rng.standard_normal(n)
    return norm(bp(x,900,3500))
def hat(open_=False):
    n=int((0.22 if open_ else 0.05)*SR); t=np.arange(n)/SR
    return norm(hp(rng.standard_normal(n),7000,4)*np.exp(-t/(0.06 if open_ else 0.012)))
def snare():
    n=int(0.18*SR); t=np.arange(n)/SR
    x=bp(rng.standard_normal(n),1200,6000)*np.exp(-t/0.05)+0.5*np.sin(2*np.pi*190*t)*np.exp(-t/0.03)
    return norm(x)
K,C,HC,HO,SN=kick(),clap(),hat(),hat(True),snare()
# ---------- synths ----------
def saw(f,n,phase=None):
    t=np.arange(n)/SR; p=(f*t+(rng.random() if phase is None else phase))%1; return 2*p-1
def supersaw(notes,dur,att=0.005,rel=0.08,cut=5000):
    n=int(dur*SR); x=np.zeros(n)
    for nt in notes:
        for d in (-0.19,-0.11,-0.05,0,0.05,0.11,0.19): x+=saw(hz(nt+d),n)
    t=np.arange(n)/SR; env=np.minimum(1,t/att)*np.clip((dur-t)/rel,0,1)
    return lp(x*env,cut,2)/ (7*len(notes))
def bassnote(note,dur):
    n=int(dur*SR); t=np.arange(n)/SR; f=hz(note)
    x=0.6*saw(f,n,0)+0.6*np.sin(2*np.pi*f*t)+0.4*np.sin(2*np.pi*f/2*t)
    env=np.minimum(1,t/0.004)*np.exp(-t/0.25)*np.clip((dur-t)/0.02,0,1)
    return lp(x,900,2)*env
# chords E minor: Em C G D  (MIDI)
CH=[[64,67,71],[60,64,67],[62,67,71],[62,66,69]]
ROOT=[40,36,43,38]
STAB_POS=[0,3,6,10,12]  # 16ths
drums=np.zeros(N); bass=np.zeros(N); syn=np.zeros(N); chick=np.zeros(N); fx=np.zeros(N)
def drop_bar(b,full=True):
    c=b%4
    for q in range(4): add(drums,K,T(b,4*q),1.0)
    for q in (1,3): add(drums,C,T(b,4*q),0.55)
    for q in range(4): add(drums,HO,T(b,4*q+2),0.22)
    for s in range(16):
        if s%2: add(drums,HC,T(b,s),0.12)
    for q in range(4):  # offbeat bass + 16th pickup
        add(bass,bassnote(ROOT[c],B/2*0.9),T(b,4*q+2),0.95)
        add(bass,bassnote(ROOT[c]+12,S16*0.9),T(b,4*q+3),0.5)
    for p,ln in zip(STAB_POS,[2,2,3,2,2]):
        add(syn,supersaw(CH[c],ln*S16*0.95),T(b,p),0.55 if full else 0.4)
# ---------- arrangement ----------
# Drop A bars 0-7 (starts strong at t=0)
crash=norm(hp(rng.standard_normal(int(1.8*SR)),3000))*np.exp(-np.arange(int(1.8*SR))/SR/0.5)
boom=np.sin(2*np.pi*np.cumsum(60*np.exp(-np.arange(int(1.2*SR))/SR/0.6)+30)/SR)*np.exp(-np.arange(int(1.2*SR))/SR/0.45)
for b in range(0,8):
    drop_bar(b)
    add(chick,BAWK,T(b,0),1.0); add(chick,BUK,T(b,6),0.8); add(chick,BAWK3 if b%2 else BAWK2,T(b,8),0.9)
    add(chick,BUK2,T(b,11),0.7); add(chick,BUK,T(b,14),0.75)
add(fx,crash,0,0.35); add(fx,boom,0,0.6)
# Breakdown bars 8-11: pad + cluck run, filtered, no kick
for b in range(8,12):
    c=b%4; add(syn,supersaw(CH[c],BAR,att=0.25,rel=0.4,cut=2200),T(b),0.6)
    add(bass,lp(bassnote(ROOT[c],BAR)*0+np.sin(2*np.pi*hz(ROOT[c])*np.arange(int(BAR*SR))/SR)*np.minimum(1,np.arange(int(BAR*SR))/SR/0.2)*np.clip((BAR-np.arange(int(BAR*SR))/SR)/0.3,0,1),300),T(b),0.18)
    for q in range(4): add(drums,HC,T(b,4*q+2),0.08)
add(chick,CLUCKS[:int(4*BAR*SR)],T(8),0.85)
add(fx,crash,T(8),0.25)
# Build bars 12-15: snare roll accelerating, riser, bawk stutter, kick quarter->8ths
for b in range(12,16):
    c=b%4; add(syn,supersaw(CH[c],BAR,att=0.01,rel=0.1,cut=1500+800*(b-12)),T(b),0.45)
    step={12:4,13:2,14:1,15:1}[b] if b<15 else 1
    for s in range(0,16,step): add(drums,SN,T(b,s),0.15+0.07*(b-12)+(0.02*s if b==15 else 0))
    for q in range(4): add(drums,K,T(b,4*q),0.7)
stut=BAWK[:int(0.07*SR)].copy(); stut[-200:]*=np.linspace(1,0,200)
for s in range(0,16,4): add(chick,BAWK,T(12,s),0.8); add(chick,BAWK,T(13,s),0.8)
for s in range(0,16,2): add(chick,shift(stut,s/2),T(14,s),1.1)
for s in range(16): add(chick,shift(stut,8+s/2),T(15,s),1.1)
nr=int(4*BAR*SR); tt=np.arange(nr)/SR; noise=rng.standard_normal(nr)
riser=np.zeros(nr); seg=int(0.05*SR)
for i in range(0,nr,seg):
    f=300+9000*(i/nr)**2; riser[i:i+seg]=bp(noise[max(0,i-2000):i+seg],f,min(f*2,18000))[-len(riser[i:i+seg]):]
riser*=(tt/tt[-1])**1.5
up=saw(1,nr)*0; upf=hz(52)*2**(3*tt/tt[-1]); up=np.sin(2*np.pi*np.cumsum(upf)/SR)*(tt/tt[-1])**2
add(fx,norm(riser),T(12),0.35); add(fx,up,T(12),0.12)
# Drop B bars 16-23: pitched bawk melody (semitones relative to E5)
MEL=[[0,0,3,7],[0,0,3,8],[-2,-2,3,7],[-2,-2,2,5]]
MPOS=[0,3,6,10]
for b in range(16,24):
    drop_bar(b)
    for p,s in zip(MPOS,MEL[b%4]): add(chick,shift(BAWK if p in (0,6) else BAWK2,s),T(b,p),0.95)
    add(chick,BUK,T(b,13),0.7); add(chick,BUK2,T(b,14),0.6)
add(fx,crash,T(16),0.4); add(fx,boom,T(16),0.7)
# ending: final bawk + crash
add(chick,BAWK,T(24),1.0); add(fx,crash,T(24),0.3); add(drums,K,T(24),1.0)
# ---------- sidechain ----------
sc=np.ones(N); env_len=int(0.22*SR); e=1-0.75*np.exp(-np.arange(env_len)/SR/0.07); e[:int(0.004*SR)]=0.25
for b in list(range(0,8))+list(range(12,16))+list(range(16,24)):
    for q in range(4):
        i=int(T(b,4*q)*SR); L=min(env_len,N-i); sc[i:i+L]=np.minimum(sc[i:i+L],e[:L])
# duck synths under the chicken too (keeps hook on top)
ce=np.abs(chick); ce=np.convolve(ce,np.ones(441)/441,'same'); ce/=ce.max()+1e-9
cduck=1-0.45*np.clip(ce*3,0,1)
syn_d=syn*sc*cduck; bass_d=bass*sc
chick_e=hp(chick,180)  # keep chicken out of kick/bass band
# stereo: synth wide via Haas, others center
d=int(0.012*SR)
synL=syn_d; synR=np.concatenate([np.zeros(d),syn_d[:-d]])
L=1.0*drums+0.9*bass_d+2.2*synL+1.15*chick_e+0.6*fx
R=1.0*drums+0.9*bass_d+2.2*synR+1.15*chick_e+0.6*fx
mix=np.stack([L,R],1)
np.save('stems_chick.npy',chick_e.astype(np.float32)); np.save('stems_beat.npy',(drums+bass_d+2.2*syn_d+0.6*fx).astype(np.float32))
mix/=np.abs(mix).max()
sf.write('remix_premaster.wav',mix.astype(np.float32),SR,subtype='FLOAT')
print('dur',N/SR)
def r(x,a,b): s=x[int(a*SR):int(b*SR)]; return 20*np.log10(np.sqrt(np.mean(s**2))+1e-12)
for nm,x in [('drums',drums),('bass',0.9*bass_d),('syn',2.2*syn_d),('chick',1.15*chick_e),('fx',0.6*fx)]:
    print(nm, 'dropA %.1f'%r(x,0,15),'brk %.1f'%r(x,15,22.5),'build %.1f'%r(x,22.5,30),'dropB %.1f'%r(x,30,45))
