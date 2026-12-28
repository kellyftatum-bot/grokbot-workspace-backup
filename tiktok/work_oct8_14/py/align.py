#!/usr/bin/env python3
"""Word timestamps for a rendered HeyGen narration: faster-whisper words aligned onto the exact script words.
usage: align.py audio.wav script.txt out.json"""
import sys, json, re, difflib
from faster_whisper import WhisperModel
audio, script, out = sys.argv[1:4]
import os
m = WhisperModel(os.environ.get('WM','small.en'), device='cpu', compute_type='int8')
import subprocess, numpy as np
pcm = subprocess.run(['ffmpeg','-v','error','-i',audio,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True,check=True).stdout
arr = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0
def full(**kw):
    # long-form whisper sometimes drops whole passages; transcribe ~15 s chunks split at quiet points
    fr = 320; rms = np.sqrt(np.convolve(arr ** 2, np.ones(fr) / fr, mode='same'))[::fr]
    dur = len(arr) / 16000; cuts = [0.0]; t = 15.0
    while t < dur - 4:
        lo, hi = int((t - 2.5) * 50), int((t + 2.5) * 50)
        k = lo + int(np.argmin(rms[lo:hi])); cuts.append(k / 50); t = cuts[-1] + 15.0
    cuts.append(dur); out = []
    for a, b in zip(cuts, cuts[1:]):
        sg, _ = m.transcribe(arr[int(a * 16000):int(b * 16000)], word_timestamps=True, beam_size=5, condition_on_previous_text=False, **kw)
        out += [dict(w=w.word.strip(), s=round(w.start + a, 3), e=round(w.end + a, 3)) for x in sg for w in x.words]
    return out
nscript = len(open(script).read().split())
hw = full(vad_filter=False)
norm = lambda x: re.sub(r"[^a-z0-9]", '', x.lower().replace('’', "'"))
# script words keep line (sentence group) index
sw = []
for li, line in enumerate(open(script).read().strip().splitlines()):
    for w in line.split():
        sw.append(dict(w=w, line=li))
A = [norm(x['w']) for x in sw]; B = [norm(x['w']) for x in hw]
sm = difflib.SequenceMatcher(None, A, B, autojunk=False)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == 'equal':
        for k in range(i2 - i1):
            sw[i1 + k]['s'] = hw[j1 + k]['s']; sw[i1 + k]['e'] = hw[j1 + k]['e']
    elif tag == 'replace' and j2 > j1:
        s0, e0 = hw[j1]['s'], hw[j2 - 1]['e']; n = i2 - i1
        tot = sum(len(sw[i]['w']) + 1 for i in range(i1, i2)); t = s0
        for i in range(i1, i2):
            d = (e0 - s0) * (len(sw[i]['w']) + 1) / tot
            sw[i]['s'] = round(t, 3); sw[i]['e'] = round(t + d, 3); t += d
# fill any unmatched words by interpolation between neighbours
for i, x in enumerate(sw):
    if 's' not in x:
        prv = next((sw[k]['e'] for k in range(i - 1, -1, -1) if 's' in sw[k]), 0.0)
        nxt = next((sw[k]['s'] for k in range(i + 1, len(sw)) if 's' in sw[k]), prv + 0.3)
        x['s'] = prv; x['e'] = max(prv + 0.05, min(nxt, prv + 0.3)); x['interp'] = True
# local re-transcription for any unmatched runs
def local(t0, t1):
    a0 = int(max(0, t0) * 16000); a1 = int(t1 * 16000)
    sg, _ = m.transcribe(arr[a0:a1], word_timestamps=True, beam_size=5, condition_on_previous_text=False)
    return [dict(w=w.word.strip(), s=round(w.start + a0 / 16000, 3), e=round(w.end + a0 / 16000, 3)) for x in sg for w in x.words]
i = 0
while i < len(sw):
    if not sw[i].get('interp'): i += 1; continue
    j = i
    while j < len(sw) and sw[j].get('interp'): j += 1
    lo = max(0, i - 4); hi = min(len(sw), j + 4)
    t0 = (sw[lo - 1]['e'] if lo > 0 else 0) - 0.3; t1 = (sw[hi]['s'] if hi < len(sw) else len(arr) / 16000) + 0.3
    lw = local(t0, t1)
    A2 = [norm(x['w']) for x in sw[lo:hi]]; B2 = [norm(x['w']) for x in lw]
    for tag, a1, a2, b1, b2 in difflib.SequenceMatcher(None, A2, B2, autojunk=False).get_opcodes():
        if tag == 'equal':
            for k in range(a2 - a1):
                x = sw[lo + a1 + k]; x['s'] = lw[b1 + k]['s']; x['e'] = lw[b1 + k]['e']; x.pop('interp', None)
    i = j
miss = sum(1 for x in sw if x.get('interp'))
json.dump(dict(words=sw, heard=hw), open(out, 'w'), indent=0)
print('script words', len(sw), 'heard', len(hw), 'interpolated', miss, 'ratio', round(sm.ratio(), 3))
print('heard text:', ' '.join(x['w'] for x in hw))
