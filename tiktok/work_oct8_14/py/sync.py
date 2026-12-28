import sys,re,json,subprocess,numpy as np
from faster_whisper import WhisperModel
name=sys.argv[1]; W='/workspace/tiktok/work_oct8_14'
f=f'/workspace/tiktok/videos/{name}_phone.mp4'
pcm=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout
arr=np.frombuffer(pcm,np.int16).astype(np.float32)/32768
m=WhisperModel('small.en',device='cpu',compute_type='int8')
fr=320; rms=np.sqrt(np.convolve(arr**2,np.ones(fr)/fr,mode='same'))[::fr]
dur=len(arr)/16000; cuts=[0.0]; t=12.0
while t<dur-4:
    lo,hi=int((t-2.5)*50),int((t+2.5)*50); k=lo+int(np.argmin(rms[lo:hi])); cuts.append(k/50); t=cuts[-1]+12.0
cuts.append(dur); hw=[]
for a,b in zip(cuts,cuts[1:]):
    sg,_=m.transcribe(arr[int(a*16000):int(b*16000)],word_timestamps=True,beam_size=5,condition_on_previous_text=False)
    hw+=[(w.word.strip(),w.start+a,w.end+a) for x in sg for w in x.words]
ass=open(f'{W}/build/{name}/{name}.ass').read()
def tt(s): h,mm,x=s.split(':'); return int(h)*3600+int(mm)*60+float(x)
ev=[]
for a,b,t in re.findall(r'Dialogue: 0,([\d:.]+),([\d:.]+),Cap,,0,0,0,,(.*)',ass):
    t=re.sub(r'\{[^}]*\}','',t); ev.append((tt(a),tt(b),[re.sub(r"[^a-z0-9]","",x.lower()) for x in t.split()]))
n=lambda x: re.sub(r"[^a-z0-9]","",x.lower())
ok=0; bad=[]
for w,s,e in hw:
    mid=(s+e)/2; k=n(w)
    if not k: continue
    act=[c for c in ev if c[0]-0.15<=mid<=c[1]+0.15]
    if any(k in c[2] or any(k in y or y in k for y in c[2] if y) for c in act): ok+=1
    else: bad.append((w,round(s,2)))
print(f'{name}: heard {len(hw)} words, caption-synced {ok}, mismatched {len(bad)}', bad[:20])
print('heard end', round(hw[-1][2],2), 'text:', ' '.join(x[0] for x in hw))
