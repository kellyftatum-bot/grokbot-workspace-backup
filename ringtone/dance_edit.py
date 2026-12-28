#!/usr/bin/env python3
"""Beat-synced 'chicken dance' edit: Kelly's gym clip cut to remix.mp3 (128 BPM, beat grid t=k*60/128 from 0).
Every output frame = (source time, zoom, shake, brightness, flip). Motion peaks (optical-flow, camera-motion removed)
are anchored to beat starts and each beat is eased-out (fastest right on the beat) so moves 'hit' the beat."""
import cv2, numpy as np, subprocess, sys, os
SRC='/home/box/agent-data/agents/debb314d-ebee-4f14-8957-ca54a94658d6/attachments/78a8dfe836972993ff4b40ed2aac8e51aed1b09764be0acbc5a5e8db8141d490.mp4'
MUSIC='/workspace/ringtone/remix.mp3'; OUT='/workspace/ringtone/chicken-dance-video.mp4'
FPS=30; B=60/128; BAR=4*B; DUR=46.5; W,H=720,1280; SFPS=30000/1001
# ---------- load source (jpeg in RAM) + motion curve ----------
cap=cv2.VideoCapture(SRC); jpg=[]; prev=None; mot=[]
while True:
    ok,f=cap.read()
    if not ok: break
    jpg.append(cv2.imencode('.jpg',f,[cv2.IMWRITE_JPEG_QUALITY,95])[1])
    g=cv2.cvtColor(cv2.resize(f,(180,320)),cv2.COLOR_BGR2GRAY)
    if prev is None: mot.append(0.0)
    else:
        fl=cv2.calcOpticalFlowFarneback(prev,g,None,0.5,3,15,3,5,1.2,0)
        r=fl-np.median(fl.reshape(-1,2),0); mot.append(np.percentile(np.linalg.norm(r,axis=2),98))
    prev=g
NF=len(jpg); SMAX=(NF-2)/SFPS
mot=np.convolve(np.array(mot),np.ones(5)/5,'same')
def peak(a,b):  # time of strongest subject motion in [a,b]
    i0,i1=int(a*SFPS),max(int(a*SFPS)+1,int(b*SFPS)); return (i0+np.argmax(mot[i0:i1]))/SFPS
def eo(x,k=3.0): return (1-np.exp(-k*x))/(1-np.exp(-k))   # ease-out: fast at beat, settles before next
# ---------- beat plan: list of (beat_index, kind, params) ----------
plan={}
def advance(bar,a,b,lead=0.05):
    """4 beats travelling a->b; interior beat starts snapped to nearby motion peaks."""
    bounds=[a]
    for i in range(1,4):
        n=a+(b-a)*i/4; p=peak(n-0.22,n+0.22)-lead
        bounds.append(min(max(p,bounds[-1]+0.18),b-(4-i)*0.18))
    bounds.append(b)
    for i in range(4): plan[bar*4+i]=('ramp',bounds[i],bounds[i+1])
def bounce(bar,win,w=0.24,flip=False,beats=range(4)):
    p=peak(*win)
    for i in beats: plan[bar*4+i]=('bounce',p-w*0.35,p+w*0.65,flip and i%2==1)
def cuts(bar,starts,length=0.40,flip=False):
    for i,s in enumerate(starts): plan[bar*4+i]=('ramp',s,s+length,flip and i%2==1)
def stutter(bar,s0,s1,div,loop):
    for i in range(4): plan[bar*4+i]=('stutter',s0+(s1-s0)*i/4,div,loop)
# Drop A (0-15 s): advance bar / dance-bounce bar alternating
advance(0,0.00,2.40); bounce(1,(1.6,2.4),w=0.27)            # crawl by the cones, head-bob loop on the big lunge
advance(2,2.40,4.40); bounce(3,(2.9,4.3),w=0.27,flip=True)   # legs-up roll, mirrored bob
advance(4,4.40,7.00); bounce(5,(5.0,7.0),w=0.24)             # front-row classmate + boy behind
advance(6,7.00,10.2); bounce(7,(9.2,10.2),w=0.27,flip=True)  # rolling behind the bag
# Breakdown (15-22.5 s): real-time glide, bar-downbeat soft punches only
for bt in range(32,48): plan[bt]=('lin',10.2+(bt-32)*B*1.0,10.2+(bt-31)*B*1.0)
# Build (22.5-30 s): quarter cuts -> 8th bounces -> 16th stutters with rising zoom
cuts(12,[peak(17.6,18.6)-0.05,peak(20.6,21.4)-0.05,peak(22.3,23.0)-0.05,peak(23.0,23.8)-0.05])
for i in range(4): plan[52+i]=('bounce8',peak(16.0,17.6)-0.08,peak(16.0,17.6)+0.12,i%2==1)
stutter(14,22.4,23.4,4,0.10); stutter(15,23.4,24.2,4,0.08)
# Drop B (30-45 s): mirrored dance loops, highlight montage, reverse ping-pong
advance(16,21.0,23.6); bounce(17,(22.5,23.8),w=0.27,flip=True)
advance(18,23.6,25.6); bounce(19,(24.8,25.6),w=0.24)
cuts(20,[peak(0.6,1.4)-0.05,peak(1.6,2.4)-0.05,peak(9.2,10.0)-0.05,peak(16.2,17.0)-0.05],0.45,flip=True)
bounce(21,(1.6,2.4),w=0.30,flip=True)
for i in range(4): plan[88+i]=('ramp',18.0-i*0.5,17.5-i*0.5)       # reverse ping-pong (plays backwards on beat)
bounce(23,(16.0,17.6),w=0.30)
plan[96]=('lin',16.8,17.4)        # final bawk hit; slow-mo out (beats 96-99 cover 45-46.5+)
plan[97]=('lin',17.4,17.65); plan[98]=('lin',17.65,17.9); plan[99]=('lin',17.9,18.15)
# ---------- per-frame parameters ----------
def section(t):
    if t<15: return 'dropA'
    if t<22.5: return 'brk'
    if t<30: return 'build'
    if t<45: return 'dropB'
    return 'end'
def src_time(t):
    k=int(t//B); ph=(t-k*B)/B; kind,*p=plan[k]; flip=False
    if kind=='ramp': a,b,*f=p; s=a+(b-a)*eo(ph); flip=bool(f and f[0])
    elif kind=='lin': a,b=p; s=a+(b-a)*ph
    elif kind=='bounce':
        a,b,flip=p; s=a+(b-a)*(eo(ph*2) if ph<0.5 else 1-eo(ph*2-1))
    elif kind=='bounce8':
        a,b,flip=p; q=(ph*2)%1; s=a+(b-a)*(eo(q*2) if q<0.5 else 1-eo(q*2-1))
    elif kind=='stutter':
        s0,div,loop=p; q=(ph*div)%1; s=s0+loop*q
    return min(max(s,0),SMAX),flip
def env(dt,tau): return np.exp(-dt/tau) if dt>=0 else 0.0
def punch(dt,amp,dur=0.15):  # snap in, ease back over dur
    if dt<0 or dt>dur: return 0.0
    x=dt/dur; return amp*(1-x)**2
rng=np.random.default_rng(3)
shakevec=[rng.uniform(-1,1,2) for _ in range(200)]
def fx(t):
    k=int(t//B); dt=t-k*B; sec=section(t); bar_down=(k%4==0)
    z=1.0; sh=np.zeros(2); br=0.0
    if sec=='dropA':
        z=1.02+punch(dt,0.13 if bar_down else 0.08); br=18*env(dt,0.06) if bar_down else 0
    elif sec=='brk':
        bt=(t-15)%BAR; z=1.02+0.05*bt/BAR+(punch(dt,0.05,0.25) if bar_down else 0)
    elif sec=='build':
        b=int((t-22.5)//BAR)
        if b==0: z=1.03+punch(dt,0.08)
        elif b==1: z=1.04+punch((t-22.5)%(B/2),0.06,0.12)
        else:
            u=(t-22.5-2*BAR)/(2*BAR); z=1.04+0.30*u**2+punch((t-22.5)%(B/4),0.03,0.08)
            if t>29.6: br=110*((t-29.6)/0.4)**2                              # whiteout into the drop
    elif sec=='dropB':
        z=1.06+punch(dt,0.14 if bar_down else 0.09); sh=shakevec[k%200]*14*env(dt,0.05)
        if t<30.25: br=140*env(t-30,0.08)
        elif bar_down: br=20*env(dt,0.06)
    else:
        z=1.06+punch(t-45,0.16,0.3); br=(140*env(t-45,0.08))
    return z,sh,br
# ---------- render ----------
cache={}
def frame(i):
    i=min(max(i,0),NF-1)
    if i not in cache:
        if len(cache)>40: cache.pop(next(iter(cache)))
        cache[i]=cv2.imdecode(jpg[i],cv2.IMREAD_COLOR)
    return cache[i]
nout=int(round(DUR*FPS)); log=[]
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-',
    '-i',MUSIC,'-map','0:v','-map','1:a','-c:v','libx264','-preset','slow','-crf','18','-pix_fmt','yuv420p',
    '-c:a','aac','-b:a','192k','-t',str(DUR),'-movflags','+faststart',OUT],stdin=subprocess.PIPE)
for n in range(nout):
    t=n/FPS; s,flip=src_time(t); z,sh,br=fx(t)
    img=frame(int(round(s*SFPS)))
    if flip: img=img[:,::-1]
    M=cv2.getRotationMatrix2D((W/2,H/2),0,z); M[:,2]+=sh
    out=cv2.warpAffine(img,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    if br>0: out=cv2.add(out,np.full_like(out,int(min(br,255))))
    if t>DUR-0.7: out=(out*max(0,(DUR-t)/0.7)).astype(np.uint8)   # short fade-out on the tail
    p.stdin.write(np.ascontiguousarray(out).tobytes()); log.append((t,s,z,flip))
p.stdin.close(); p.wait()
np.save('/workspace/ringtone/dv/editlog.npy',np.array([(a,b,c,d) for a,b,c,d in log],float))
print('wrote',OUT,'frames',nout)
