import sys
from faster_whisper import WhisperModel
m=WhisperModel(sys.argv[2] if len(sys.argv)>2 else "small", device="cpu", compute_type="int8")
import numpy as np
from scipy.io import wavfile
sr,a=wavfile.read(sys.argv[1]); a=(a.astype(np.float32)/32768.0)
segs,_=m.transcribe(a, language="en", word_timestamps=True, vad_filter=False)
for s in segs:
    print(f"[{s.start:7.2f}-{s.end:7.2f}] {s.text}")
    for w in s.words[:12]: print(f"    {w.start:7.2f} {w.end:7.2f} {w.word}")
