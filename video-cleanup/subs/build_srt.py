# words JSON -> readable SRT (max 2 lines x 42 chars, timed to speech), with term corrections.
import json, re, sys
src = sys.argv[1]; out = sys.argv[2]
corr = json.load(open("subs/corrections.json"))
segs = json.load(open(src))
words = [dict(w) for s in segs for w in s["words"]]
norm = lambda x: re.sub(r"[^\w']", "", x).lower()
# word-sequence corrections (work across cue boundaries); keep trailing punctuation of last word
for frm, to in corr:
    f = frm.split(); i = 0
    while i <= len(words) - len(f):
        if [norm(w["word"]) for w in words[i:i+len(f)]] == [norm(x) for x in f]:
            punct = re.search(r"[^\w']*$", words[i+len(f)-1]["word"]).group()
            words[i]["word"] = " " + to + punct; words[i]["end"] = words[i+len(f)-1]["end"]
            del words[i+1:i+len(f)]
        i += 1
corr = {}
MAXC, MAXL, MAXDUR, GAP = 42, 2, 6.0, 0.7

def fmt(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"

def wrap(text):
    if len(text) <= MAXC: return [text]
    best = None
    for i, ch in enumerate(text):
        if ch == " ":
            a, b = text[:i], text[i+1:]
            if len(a) <= MAXC and len(b) <= MAXC:
                score = abs(len(a) - len(b))
                if best is None or score < best[0]: best = (score, [a, b])
    return best[1] if best else None

def fix(text):
    for pat, rep in corr.items(): text = re.sub(pat, rep, text)
    return re.sub(r"\s+", " ", text).strip()

cues, cur = [], []
def flush():
    if cur: cues.append((cur[0]["start"], cur[-1]["end"], "".join(w["word"] for w in cur)))
    cur.clear()
for w in words:
    if cur:
        cand = fix("".join(x["word"] for x in cur + [w]))
        gap = w["start"] - cur[-1]["end"]
        if gap > GAP or wrap(cand) is None or w["end"] - cur[0]["start"] > MAXDUR:
            flush()
    cur.append(w)
    txt = cur[-1]["word"].strip()
    if re.search(r"[.?!]$", txt) and len(fix("".join(x["word"] for x in cur))) > 20: flush()
flush()

with open(out, "w") as f:
    n = 0
    for i, (s, e, t) in enumerate(cues):
        t = fix(t)
        if not t: continue
        nxt = cues[i+1][0] if i + 1 < len(cues) else e + 2
        e = max(e + 0.25, s + 1.0); e = min(e, nxt - 0.05)   # readable minimum, no overlap
        n += 1
        f.write(f"{n}\n{fmt(s)} --> {fmt(e)}\n" + "\n".join(wrap(t) or [t]) + "\n\n")
print(n, "cues")
