import numpy as np,subprocess
from faster_whisper import WhisperModel
aud=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","rec.wav","-f","s16le","-"],capture_output=True).stdout,np.int16).astype(np.float32)/32768
m=WhisperModel("small.en",device="cpu",compute_type="int8",cpu_threads=8)
segs,_=m.transcribe(aud,vad_filter=True,beam_size=1)
with open("Sexual Harassment Recording - Transcript.txt","w") as f:
  for s in segs:
    f.write(f"[{int(s.start//60):02d}:{int(s.start%60):02d}] {s.text.strip()}\n"); f.flush()
