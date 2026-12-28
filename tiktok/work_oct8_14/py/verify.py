import sys, json, subprocess, re, numpy as np
from PIL import Image
W='/workspace/tiktok/work_oct8_14'; V='/workspace/tiktok/videos'
name=sys.argv[1]; FPS=25
def sh(c): return subprocess.run(c,shell=True,capture_output=True,text=True)
res={}
for kind in ['final','phone']:
    f=f'{V}/{name}_{kind}.mp4'
    p=json.loads(sh(f'ffprobe -v error -show_entries format=duration:stream=codec_type,codec_name,width,height,r_frame_rate,nb_frames,profile,level,duration,bit_rate -of json {f}').stdout)
    vs=[s for s in p['streams'] if s['codec_type']=='video'][0]; au=[s for s in p['streams'] if s['codec_type']=='audio']
    print(kind, 'fmt dur', p['format']['duration'], 'v', vs['width'],vs['height'],vs['r_frame_rate'],vs.get('nb_frames'),vs.get('profile'),vs.get('level'),'vdur',vs.get('duration'),'vbr',vs.get('bit_rate'),'| a',[ (a['codec_name'],a.get('duration'),a.get('bit_rate')) for a in au])
f=f'{V}/{name}_phone.mp4'
bd=sh(f'ffmpeg -hide_banner -i {f} -vf blackdetect=d=0.04:pix_th=0.10 -an -f null - 2>&1 | grep blackdetect').stdout.strip()
print('blackdetect:', bd or 'none')
fr=sh(f"ffmpeg -hide_banner -i {f} -vf \"select='lt(prev_selected_t,0)+1',blackframe=amount=98:threshold=24\" -an -f null - 2>&1 | grep -c blackframe").stdout.strip()
print('blackframe(98%) count:', fr)
sd=sh(f'ffmpeg -hide_banner -i {f} -af silencedetect=n=-45dB:d=1.0 -vn -f null - 2>&1 | grep silence_').stdout.strip()
print('silences >1s @-45dB:', sd or 'none')
vol=sh(f'ffmpeg -hide_banner -i {f} -af volumedetect -vn -f null - 2>&1 | grep -E "mean_volume|max_volume"').stdout.strip().replace('\n',' ')
print('volume:', vol)
# captions coverage from ASS
ass=open(f'{W}/build/{name}/{name}.ass').read()
def tt(s): h,m,x=s.split(':'); return int(h)*3600+int(m)*60+float(x)
ev=[(tt(a),tt(b)) for a,b in re.findall(r'Dialogue: 0,([\d:.]+),([\d:.]+),Cap',ass)]
ev.sort(); gaps=[(round(ev[i][1],2),round(ev[i+1][0],2)) for i in range(len(ev)-1) if ev[i+1][0]-ev[i][1]>0.01]
print('caption events',len(ev),'first',ev[0][0],'last end',ev[-1][1],'blank gaps',gaps)
plan=json.load(open(f'{W}/build/{name}/plan.json'))
words=plan['words']
# blank gaps where pause < 1 s (should be none)
bad=[g for g in gaps if g[1]-g[0]<1.0]
print('blank gaps < 1s:', bad)
# word coverage: every word midpoint is inside a caption event
unc=[w['w'] for w in words if not any(a<= (w['os']+w['oe'])/2 <=b for a,b in ev)]
print('words not covered by a caption:', unc)
# sample frames: caption pixels (white w/ dark outline) in caption band
cy=int(sys.argv[2]) if len(sys.argv)>2 else 1290
ts=np.arange(0.5,61.6,2.0); miss=[]
for t in ts:
    raw=subprocess.run(f'ffmpeg -v error -ss {t:.2f} -i {f} -frames:v 1 -f rawvideo -pix_fmt rgb24 -',shell=True,capture_output=True).stdout
    a=np.frombuffer(raw,np.uint8).reshape(1920,1080,3)[cy-110:cy+110,100:980].astype(int)
    white=((a.min(axis=2)>225)).sum(); dark=(a.max(axis=2)<40).sum()
    incap=any(x<=t<=y for x,y in ev)
    if incap and (white<1500 or dark<1500): miss.append((round(t,1),white,dark))
print('sample points',len(ts),'caption-expected but weak:',miss)
segs=plan['segs']
print('cut list:')
for s in segs: print(f"  {s['kind']} {s['f0']/FPS:6.2f}-{s['f1']/FPS:6.2f} {s.get('src','avatar')}")
print('real_pct', round(plan['real_pct'],1))

# detect hard cuts in the final (frame difference) and compare with planned boundaries
fn=f'{V}/{name}_final.mp4'
raw=subprocess.run(f'ffmpeg -v error -i {fn} -vf scale=108:192,format=gray -f rawvideo -',shell=True,capture_output=True).stdout
A=np.frombuffer(raw,np.uint8).reshape(-1,192,108).astype(np.int16)
d=np.abs(np.diff(A,axis=0)).mean(axis=(1,2))
med=np.median(d)
cand=[i+1 for i in range(len(d)) if d[i]>max(12,6*med)]
planned=sorted(set([s['f0'] for s in segs if s['f0']>0]))
print('frames',len(A),'detected cut frames',cand)
print('planned boundaries',planned)
missing=[p for p in planned if not any(abs(p-c)<=1 for c in cand)]
extra=[c for c in cand if not any(abs(p-c)<=1 for p in planned)]
print('planned boundaries without visible cut (could be same-shot avatar->avatar zoom cut, check):',missing)
print('detected cuts not in plan:',extra)
