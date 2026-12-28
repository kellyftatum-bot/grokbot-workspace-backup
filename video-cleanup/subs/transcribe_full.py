# Full transcription of trimmed audio -> words JSON (faster-whisper, CPU, free)
import json, sys, time, numpy as np
from scipy.io import wavfile
from faster_whisper import WhisperModel
model = sys.argv[1] if len(sys.argv) > 1 else "medium.en"
sr, a = wavfile.read("subs/trimmed_16k.wav"); a = a.astype(np.float32) / 32768.0
m = WhisperModel(model, device="cpu", compute_type="float32", cpu_threads=6)
t = time.time()
segs, _ = m.transcribe(a, language="en", word_timestamps=True, vad_filter=True, beam_size=5, condition_on_previous_text=False)
out = []
for s in segs:
    out.append({"start": s.start, "end": s.end, "text": s.text,
                "words": [{"start": w.start, "end": w.end, "word": w.word, "p": w.probability} for w in s.words]})
    print(f"[{s.start:8.2f}] {s.text}", flush=True)
json.dump(out, open(f"subs/words_{model}.json", "w"), indent=1)
print("DONE", round(time.time() - t), "s")
