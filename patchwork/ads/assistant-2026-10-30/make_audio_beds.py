# Synthesized (original, license-clean) music bed + ring/pickup SFX with numpy. No samples used.
# Usage: python3 make_audio_beds.py DURATION LIFT_T RING_END OUT_PREFIX
import numpy as np,sys,wave
SR=44100
def save(fn,x):
    x=np.clip(x,-1,1);s=(x*32767).astype(np.int16)
    st=np.stack([s,s],1) if s.ndim==1 else s
    with wave.open(fn,'wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(st.tobytes())
def tone(f,d,a=1.0):
    t=np.arange(int(d*SR))/SR;return a*np.sin(2*np.pi*f*t)
def env(n,att=0.02,rel=0.3):
    e=np.ones(n);A=int(att*SR);R=int(rel*SR)
    e[:A]=np.linspace(0,1,A);e[-R:]=np.minimum(e[-R:],np.linspace(1,0,R));return e
def music(D,lift):
    n=int(D*SR);out=np.zeros(n);t=np.arange(n)/SR
    minor=[[110,130.81,164.81],[87.31,110,130.81]]   # Am, F
    major=[[130.81,164.81,196],[98,123.47,146.83],[110,130.81,164.81],[87.31,110,130.81]]  # C G Am F
    bar=2.0
    for b in range(int(D/bar)+1):
        st=b*bar;tt=st
        ch=(minor[b%2] if st<lift else major[b%4])
        d=min(bar,D-st)
        if d<=0: break
        seg=sum(tone(f,d,0.18)+tone(f*2,d,0.06)+tone(f*1.003,d,0.08) for f in ch)*env(int(d*SR),0.4,0.6)
        i=int(st*SR);out[i:i+len(seg)]+=seg[:n-i]
    # soft heartbeat pulse before lift, driving 8th-note pluck after
    for k in np.arange(0,D,0.5 if True else 1):
        i=int(k*SR)
        if k<lift and (k*2)%2==0:
            p=tone(55,0.25,0.5)*np.exp(-np.arange(int(0.25*SR))/SR*14)
        elif k>=lift:
            p=tone(523.25 if int(k*2)%4 in (0,3) else 659.25,0.18,0.12)*np.exp(-np.arange(int(0.18*SR))/SR*18)
            p2=tone(65.4,0.3,0.4)*np.exp(-np.arange(int(0.3*SR))/SR*10) if int(k*2)%2==0 else 0
            if not np.isscalar(p2): out[i:i+len(p2)]+=p2[:n-i]
        else: continue
        out[i:i+len(p)]+=p[:n-i]
    fade=np.ones(n);F=int(1.2*SR);fade[-F:]=np.linspace(1,0,F);fade[:int(0.3*SR)]=np.linspace(0,1,int(0.3*SR))
    return out*fade*0.5
def ring(D,ring_end):
    n=int(D*SR);out=np.zeros(n)
    k=0.15
    while k+0.8<ring_end:
        d=0.8;t=np.arange(int(d*SR))/SR
        b=(np.sin(2*np.pi*440*t)+np.sin(2*np.pi*480*t))*0.5*(0.6+0.4*np.sign(np.sin(2*np.pi*20*t)))
        b*=env(len(b),0.01,0.05);i=int(k*SR);out[i:i+len(b)]+=b*0.35;k+=1.2
    return out
def pickup(D,at):
    n=int(D*SR);out=np.zeros(n);i=int(at*SR)
    for j,f in enumerate([880,1318.5]):
        b=tone(f,0.12,0.3)*env(int(0.12*SR),0.005,0.06);s=i+int(j*0.09*SR);out[s:s+len(b)]+=b
    return out
if __name__=="__main__":
    D,lift,re=float(sys.argv[1]),float(sys.argv[2]),float(sys.argv[3]);p=sys.argv[4]
    save(p+'_music.wav',music(D,lift));save(p+'_sfx.wav',ring(D,re)+pickup(D,lift))
