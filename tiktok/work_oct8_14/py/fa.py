# forced alignment of the exact script onto narration audio (torchaudio MMS_FA)
import sys, json, re, subprocess, numpy as np, torch, torchaudio
audio, script, out = sys.argv[1:4]
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', audio, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).copy()
lines = [l.strip() for l in open(script) if l.strip()]
words = [(w, li) for li, l in enumerate(lines) for w in l.split()]
NUM = {'8': 'eight', '24': 'twenty four'}
def norm(w):
    w = w.lower().replace('-', ' ').replace('’', "'")
    w = re.sub(r"[^a-z' ]", '', w).replace("'", '')
    return [t for t in w.split() if t] or ['a']
bundle = torchaudio.pipelines.MMS_FA
model = bundle.get_model(with_star=False).eval()
dic = bundle.get_dict(star=None)
with torch.inference_mode():
    em, _ = model(torch.from_numpy(a)[None])
toks = []; spans_idx = []
for w, li in words:
    parts = norm(w); start = len(toks)
    for p in parts:
        toks.append([dic[c] for c in p if c in dic])
    spans_idx.append((start, len(toks)))
flat = [c for t in toks for c in t]
ali, scores = torchaudio.functional.forced_align(em, torch.tensor([flat], dtype=torch.int32), blank=0)
tspans = torchaudio.functional.merge_tokens(ali[0], scores[0].exp())
ratio = a.shape[0] / em.shape[1] / 16000
# group char spans back into tokens
res = []; k = 0; tok_sp = []
for t in toks:
    sp = tspans[k:k + len(t)]; k += len(t); tok_sp.append(sp)
for (w, li), (s0, s1) in zip(words, spans_idx):
    sps = [x for t in tok_sp[s0:s1] for x in t]
    res.append(dict(w=w, line=li, s=round(sps[0].start * ratio, 3), e=round(sps[-1].end * ratio, 3), sc=round(float(np.mean([x.score for x in sps])), 3)))
json.dump(dict(words=res, heard=[]), open(out, 'w'), indent=0)
print('words', len(res), 'mean score', round(float(np.mean([r['sc'] for r in res])), 3), 'low', [ (r['w'], r['s']) for r in res if r['sc'] < 0.3][:20])
