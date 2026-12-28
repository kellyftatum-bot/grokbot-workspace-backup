import sys,json
from faster_whisper import WhisperModel
m=WhisperModel("small.en",device="cpu",compute_type="int8")
import subprocess,numpy as np
raw=subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-ac","1","-ar","16000","-f","s16le","-"],capture_output=True).stdout
aud=np.frombuffer(raw,np.int16).astype(np.float32)/32768
segs,_=m.transcribe(aud,word_timestamps=True,beam_size=5)
w=[(x.word.strip(),round(x.start,2),round(x.end,2)) for s in segs for x in s.words]
json.dump(w,open(sys.argv[2],'w'));print(' '.join(f"{a}[{b}-{c}]" for a,b,c in w))
