#!/usr/bin/env python3
"""Natural-approach TikTok builder (Oct 8-14 batch).
Avatar IV narration render + Kelly's real footage cutaways, hard jump cuts, punch-ins, handheld shake,
grain, burned captions synced to whisper word times, hook PNG 0-3s, text pops. Output exactly 62.000s."""
import json, os, re, subprocess, sys, math, random
import numpy as np
from PIL import Image, ImageOps
sys.path.insert(0, '/workspace/tiktok/work_v2')
import make_assets as MA

W = '/workspace/tiktok/work_oct8_14'
ASSETS = f'{W}/assets'; MA.A = ASSETS
VID = '/workspace/tiktok/videos'
AT = '/home/box/agent-data/agents/d19cde86-a425-424e-a89a-8733ab52e2a6/attachments'
SRC = dict(ck=f'{AT}/8a1268eba38176f616d37d1eb14d70e4785fe0cc383656e0ad4a4eda3c2efd3f.mp4',
           dog=f'{AT}/c60234b74a124a6d53df18672dc2440724e7dfef6c3bf5bbc6639eac65e3848f.mp4')
# Oct 8 PM review: photo_chickens_full.jpg has a black hen (upper-left) with a 'third leg'; photo_dog_full.jpg has an extra-leg-looking
# shape on the dog's chest + leash. Cleaned crops: chickens x>=1240 px (2760x3000), dog top 2240 px (3000x2240, head/neck only).
PHOTO = dict(ckphoto=f'{W}/frames/photo_chickens_clean.jpg', dogphoto=f'{W}/frames/photo_dog_clean.jpg')
# Real stock footage (Pexels License: free to use, no attribution required). See /workspace/tiktok/stock/sources.txt
STK = '/workspace/tiktok/stock'
STOCK = dict(
    stk_henchicks=dict(path=f'{STK}/pexels_33520923.mp4', hdr=True),    # hen + chicks foraging on grass, 3840x2160 60p HLG, 62.5 s
    stk_flock=dict(path=f'{STK}/pexels_38055060.mp4', hdr=False),       # flock of hens/roosters in shaded yard, 3840x2160 29.97p, 13.0 s
    stk_perched=dict(path=f'{STK}/pexels_34393376.mp4', hdr=False),     # two chickens perched on garden shrubs, 3840x2160 30p, 13.6 s
    stk_rooster=dict(path=f'{STK}/pexels_36177847.mp4', hdr=False),     # rooster in green coop yard, 3840x2160 24p, 27.1 s
    stk_henclose=dict(path=f'{STK}/pexels_35457748.mp4', hdr=False),    # speckled hen close-up, vertical 2160x3840 24p, 6.9 s
    # added Oct 8 for oct09-14 (vetted at 2 fps; 36147138 rejected: pink finger-like shapes poking into the cage)
    stk_yardflock=dict(path=f'{STK}/pexels_32864188.mp4', hdr=False),   # white/grey/brown hens + rooster on lawn by a fence, 4096x2160 23.98p, 20.0 s
    stk_roosterhead=dict(path=f'{STK}/pexels_35634797.mp4', hdr=True),  # rooster head/neck close-up, 3840x2160 60p HLG, 9.9 s
    stk_feathers=dict(path=f'{STK}/pexels_36177854.mp4', hdr=False),    # hen neck/hackle feathers close-up, vertical 24p; SCENE CUT at ~8.4 s -> use 0-8.2 s
    stk_henface=dict(path=f'{STK}/pexels_34785912.mp4', hdr=False),     # hen face/comb close-up, vertical 2160x3840 24p, 17.7 s
    stk_gridpeck=dict(path=f'{STK}/pexels_35280500.mp4', hdr=False),    # 3 hens pecking on a wire grid by a coop, 3840x2160 24p, 5.9 s
    stk_farmyard=dict(path=f'{STK}/pexels_35589652.mp4', hdr=False),    # hens pecking at feed on a grid, garden behind, 3840x2160 23.98p, 15.8 s
)
STOCK_MAXEND = dict(stk_feathers=8.2)
# regions of the cleaned photos (fractions of the un-mirrored image) that must never appear on screen
PHOTO_FORBID = dict(dogphoto=[(0.80, 0.66, 1.0, 1.0)],   # Kelly's hand at the dog's neck (bottom-right)
                    ckphoto=[])
BAN_CK = True   # Oct 8 decision: the 8a1268 chicken clip is AI-generated and warps (legs/necks) even inside CK_STABLE -> never use its video
FPS = 25; TOTAL_F = 62 * FPS
TM = "zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p"
PF = '/usr/share/fonts/truetype/sand-box/google/Poppins'
ENC = "-threads 4 -c:v libx264 -preset slow -crf 17 -profile:v high -pix_fmt yuv420p -r 25 -c:a aac -b:a 192k -ar 48000 -t 62 -movflags +faststart".split()
PHONE = "-threads 4 -c:v libx264 -profile:v high -level 4.1 -pix_fmt yuv420p -preset slow -b:v 2200k -maxrate 3M -bufsize 6M -r 25 -c:a aac -b:a 128k -t 62 -movflags +faststart".split()
INTER = "-threads 4 -c:v libx264 -preset fast -crf 12 -pix_fmt yuv420p -r 25".split()
CK_STABLE = (12.0, 50.15)   # chicken clip: 0-11 s is handheld/shaky (phase-corr shift up to 11 px/frame); from 12 s the camera is locked off
AMB_CK_OK = [(13.4, 29.6), (32.3, 49.8)]   # (legacy) chicken-clip spans with no human speech (whisper-checked)
# Oct 8 PM: the ambience bed no longer comes from the AI chicken clip. Real recordings (Pixabay Content License,
# freesound_community "Chicken chatter" 33515 + "Chicken talk" 30453), concatenated + loudnormed to -23 LUFS.
AMB_SRC = '/workspace/tiktok/stock/audio/amb_real_bed.wav'
AMB_OK = [(3.0, 29.0), (33.0, 54.5)]       # whisper base.en: no speech; skips 0-2 s / 30-32 s (hallucinated 'Oh')
AMB_VOL = '-22dB'

def run(cmd, **kw):
    if cmd and cmd[0] == 'ffmpeg':   # box overloaded earlier: cap every ffmpeg at 4 threads
        cmd = ['ffmpeg', '-threads', '4', '-filter_threads', '4', '-filter_complex_threads', '4'] + list(cmd[1:])
    r = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if r.returncode: print(' '.join(map(str, cmd))[:3000]); print(r.stderr[-4000:]); raise SystemExit('ffmpeg failed')
    return r

def find(words, phrase, start=0):
    toks = [re.sub(r"[^a-z0-9']", '', t.lower()) for t in phrase.split()]
    ws = [re.sub(r"[^a-z0-9']", '', w['w'].lower().replace('’', "'")) for w in words]
    for i in range(start, len(ws) - len(toks) + 1):
        if ws[i:i + len(toks)] == toks: return i
    raise KeyError(phrase)

MIN_SHOW = 0.80   # every caption chunk stays on screen >= 0.8 s (shorter flashes read as "dropped words" at full speed)
MAX_MERGED = 7

def merge_short(ch):
    """Root fix for 'missing' caption words: MA.chunk breaks at every >0.15 s gap / 4 words, which left 5-11-frame
    flashes ("more than a", "Bat", "different") that are unreadable at full speed. Merge each too-short chunk into a
    neighbour (prefer staying inside the sentence) until every chunk is shown >= MIN_SHOW."""
    ch = [list(c) for c in ch]
    endsent = lambda c: bool(re.search(r'[.!?]["”]?$', c[-1]['w']))
    def disp(i):
        return (ch[i + 1][0]['s'] if i + 1 < len(ch) else ch[i][-1]['e'] + 0.5) - ch[i][0]['s']
    stuck = set()
    while True:
        cand = [(disp(i), i) for i in range(len(ch)) if disp(i) < MIN_SHOW and id(ch[i]) not in stuck]
        if not cand: break
        _, i = min(cand)
        opts = []
        for a in (i - 1, i):
            b = a + 1
            if a < 0 or b >= len(ch): continue
            n = len(ch[a]) + len(ch[b])
            if n > MAX_MERGED or MA.tw(' '.join(x['w'] for x in ch[a] + ch[b])) > 2 * MA.MAX_W: continue
            opts.append((n + (4 if endsent(ch[a]) else 0) + (1 if a == i - 1 else 0), a))
        if not opts: stuck.add(id(ch[i])); continue
        _, a = min(opts)
        ch[a:a + 2] = [ch[a] + ch[a + 1]]
    return ch

class Build:
    def __init__(self, spec):
        self.S = spec; self.name = spec['name']
        self.dir = f'{W}/build/{self.name}'; os.makedirs(self.dir, exist_ok=True)
        self.words = json.load(open(spec['words']))['words']
        for w in self.words:   # whisper sometimes stretches a word start back into the preceding pause
            mx = 0.09 * len(w['w']) + 0.18
            if 'sc' not in w and w['e'] - w['s'] > mx + 0.25: w['s'] = round(w['e'] - mx, 3)
        self.render = spec['render']
        self.rdur = float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', self.render]).stdout)

    # ---------- timeline: render time -> output time (inserted silences / trimmed gaps) ----------
    def plan(self):
        S, Wd = self.S, self.words
        idx = lambda p: p if isinstance(p, int) else find(Wd, p)
        lead = Wd[0]['s']                      # cut leading silence: speech starts ~frame 0
        start = max(0.0, lead - 0.04)
        tail = S.get('tail', 0.45)
        end_r = min(self.rdur, Wd[-1]['e'] + tail)
        inserts = {idx(k) - 1: v for k, v in S.get('inserts', {}).items()}   # silence after word (k-1) i.e. before phrase k
        trims = {}
        speech = end_r - start
        if inserts and 62.0 - speech < sum(inserts.values()):   # not enough room: shrink inserts first
            base = max(0.0, 62.0 - speech); k = base / sum(inserts.values())
            inserts = {i: v * k for i, v in inserts.items() if v * k > 0.05}
        fixed = speech + sum(inserts.values())
        slack = 62.0 - fixed
        if slack < 0:                          # trim longest gaps (never below 0.28 s)
            gaps = sorted(((Wd[i + 1]['s'] - Wd[i]['e'], i) for i in range(len(Wd) - 1)), reverse=True)
            need = -slack
            for g, i in gaps:
                if need <= 0: break
                cut = min(g - 0.28, need)
                if cut > 0.02: trims[i] = cut; need -= cut
            if need > 0.001: raise SystemExit(f'cannot fit: still {need:.2f}s over')
            slack = 0
        elif inserts:                          # scale inserts so the cut ends exactly at 62 s
            k = (sum(inserts.values()) + slack) / sum(inserts.values())
            inserts = {i: v * k for i, v in inserts.items()}; slack = 0
        # pieces: list of ('r', a, b) render intervals and ('s', d) silences
        pieces = []; a = start
        cuts = sorted(set(inserts) | set(trims))
        for i in cuts:
            mid = (Wd[i]['e'] + Wd[i + 1]['s']) / 2
            if i in trims:
                c = trims[i]; pieces.append(('r', a, mid - c / 2)); a = mid + c / 2
            if i in inserts:
                pieces.append(('r', a, mid)); pieces.append(('s', inserts[i])); a = mid
        pieces.append(('r', a, end_r))
        self.pieces = pieces; self.hold = slack   # remaining hold at the end (tpad clone)
        # mapping
        def m(t):
            o = 0.0
            for p in pieces:
                if p[0] == 's': o += p[1]; continue
                if t <= p[2] + 1e-9:
                    return o + max(0.0, t - p[1])
                o += p[2] - p[1]
            return o
        self.m = m
        self.total = sum(p[2] - p[1] if p[0] == 'r' else p[1] for p in pieces) + slack
        for w in Wd: w['os'] = m(w['s']); w['oe'] = m(w['e'])
        # inverse map for avatar pieces: output time -> render time (only inside 'r' pieces)
        self.rmap = []; o = 0.0
        for p in pieces:
            if p[0] == 's': o += p[1]; continue
            self.rmap.append((o, o + p[2] - p[1], p[1])); o += p[2] - p[1]
        # segments -> output boundaries
        segs = S['segs']
        for sg in segs: sg['i'] = idx(sg['at'])
        segs.sort(key=lambda s: s['i'])
        bounds = [0.0]
        for a_, b_ in zip(segs, segs[1:]):
            k = b_['i']; e = Wd[k - 1]['oe']; s = Wd[k]['os']; mid = (e + s) / 2
            if b_['kind'] == 'B' and a_['kind'] == 'A': t = min(e + 0.10, max(mid, s - 0.02))
            elif b_['kind'] == 'A' and a_['kind'] == 'B': t = max(s - 0.10, min(mid, e + 0.02))
            else: t = mid
            if b_.get('early'): t -= b_['early']
            bounds.append(t)
        bounds.append(62.0)
        fr = [round(t * FPS) for t in bounds]; fr[-1] = TOTAL_F
        for j, sg in enumerate(segs): sg['f0'], sg['f1'] = fr[j], fr[j + 1]
        self.segs = segs
        rf = sum(s['f1'] - s['f0'] for s in segs if s['kind'] == 'B')
        self.real_pct = 100 * rf / TOTAL_F
        print(f'{self.name}: speech {speech:.2f}s inserts {[round(v,2) for v in inserts.values()]} trims {[round(v,2) for v in trims.values()]} hold {slack:.2f}s; real footage {self.real_pct:.1f}%')
        for sg in segs:
            print(f"  {sg['kind']} {sg['f0']/FPS:6.2f}-{sg['f1']/FPS:6.2f} ({(sg['f1']-sg['f0'])/FPS:4.2f}s) {sg.get('src','avatar')} :: {' '.join(w['w'] for w in Wd if sg['f0']/FPS <= w['os'] < sg['f1']/FPS)[:70]}")
        # sanity: avatar segments must not overlap inserted silence by more than 0.3s (frozen avatar)
        for sg in segs:
            if sg['kind'] != 'A': continue
            a0, a1 = sg['f0'] / FPS, sg['f1'] / FPS
            cov = sum(max(0, min(a1, b) - max(a0, a)) for a, b, _ in self.rmap)
            if (a1 - a0) - cov > 0.04 and a1 < 61.9: print('  WARNING: avatar seg over silence', a0, a1, round((a1-a0)-cov,3))

    # ---------- B-roll clip prep ----------
    def prep_b(self, j, sg):
        n = sg['f1'] - sg['f0']; d = n / FPS; out = f'{self.dir}/b{j:02d}.mp4'
        src = sg['src']; sp = sg.get('speed', 1.0); flip = ',hflip' if sg.get('mirror') else ''
        grade = sg.get('grade', 'eq=contrast=1.02:saturation=0.97')
        if src == 'dog':   # Oct 8 review: the moving dog clip reads as a 3-legged dog / leash 'tail' even in 0-3 s -> never use it
            raise SystemExit(f'{self.name}: moving dog clip is banned, use dogphoto (seg at {sg["at"]})')
        if src == 'ck' and BAN_CK:
            raise SystemExit(f'{self.name}: AI chicken clip is banned, use a stk_* stock source (seg at {sg["at"]})')
        if src in STOCK:
            return self.prep_stock(j, sg, n, out)
        if src == 'ck' and not (CK_STABLE[0] <= sg['ss'] and sg['ss'] + d * sp + 0.6 <= CK_STABLE[1]):
            raise SystemExit(f'{self.name}: chicken clip window {sg["ss"]}+{d*sp:.2f}s is outside the stable span {CK_STABLE}')
        if sp != 1.0:
            raise SystemExit(f'{self.name}: no slow-mo / speed change on real clips (seg at {sg["at"]})')
        if src in ('ck', 'dog'):
            ss = sg['ss']; need = d * sp + 0.6
            cw, cx, cy = sg.get('crop', (1.0, 0.5, 0.5))      # crop width fraction (9:16 kept), centre
            if src == 'ck':
                pre = TM; W0, H0 = 1080, 1920
            else:   # dog: 720x1280 bt601, leash handle at bottom -> keep top 92%
                pre = 'scale=in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p'; W0, H0 = 720, 1180
            cwp = int(W0 * cw) // 2 * 2; chp = int(cwp * 16 / 9) // 2 * 2
            if chp > H0: chp = H0 // 2 * 2; cwp = int(chp * 9 / 16) // 2 * 2
            x = int(min(max(0, cx * W0 - cwp / 2), W0 - cwp)); y = int(min(max(0, cy * H0 - chp / 2), H0 - chp))
            vf = f"{pre},crop={cwp}:{chp}:{x}:{y},scale=1080:1920:flags=lanczos,setsar=1{flip},setpts=(PTS-STARTPTS)/{sp},fps={FPS},{grade},trim=end_frame={n},setpts=PTS-STARTPTS,format=yuv420p"
            run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{ss:.3f}', '-t', f'{need:.3f}', '-i', SRC[src], '-vf', vf, '-an', *INTER, '-frames:v', str(n), out])
        else:
            self.kenburns(sg, n, out)
        return out

    def prep_stock(self, j, sg, n, out):
        st = STOCK[sg['src']]; d = n / FPS; ss = sg['ss']
        info = run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', st['path']]).stdout
        info = json.loads(info); W0, H0 = info['streams'][0]['width'], info['streams'][0]['height']; dur = float(info['format']['duration'])
        dur = min(dur, STOCK_MAXEND.get(sg['src'], dur) + 0.2)
        if ss + d + 0.2 > dur: raise SystemExit(f"{self.name}: stock window {ss}+{d:.2f}s exceeds {sg['src']} ({dur:.2f}s)")
        z, cx, cy = sg.get('crop', (1.0, 0.5, 0.5))          # z: zoom (1.0 = largest 9:16 crop), centre fractions
        chp = int(min(H0, W0 * 16 / 9) / z) // 2 * 2; cwp = int(chp * 9 / 16) // 2 * 2
        x = int(min(max(0, cx * W0 - cwp / 2), W0 - cwp)); y = int(min(max(0, cy * H0 - chp / 2), H0 - chp))
        pre = TM if st['hdr'] else 'scale=in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p'
        flip = ',hflip' if sg.get('mirror') else ''
        grade = sg.get('grade', 'eq=contrast=1.02:saturation=0.97')
        ph = (j * 0.37) % 1
        # same handheld feel as the avatar bursts: 6% overscan + slow 2-sine drift (stock is tripod-locked)
        shake = (f"crop=1080:1920:x='(iw-1080)/2+7*sin(2*PI*(0.31*t+{ph:.2f}))+4*sin(2*PI*(0.73*t+{ph*2:.2f}))'"
                 f":y='(ih-1920)/2+6*sin(2*PI*(0.27*t+{ph*3:.2f}))+3*sin(2*PI*0.61*t)'")
        vf = (f"{pre},crop={cwp}:{chp}:{x}:{y},scale=1146:2036:flags=lanczos,setsar=1{flip},fps={FPS},{shake},{grade},"
              f"trim=end_frame={n},setpts=PTS-STARTPTS,format=yuv420p")
        run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{ss:.3f}', '-t', f'{d + 0.6:.3f}', '-i', st['path'], '-vf', vf, '-an', *INTER, '-frames:v', str(n), out])
        return out

    def kenburns(self, sg, n, out):
        im = ImageOps.exif_transpose(Image.open(PHOTO[sg['src']])).convert('RGB')
        sc = 3200 / max(im.size); im = im.resize((round(im.width * sc), round(im.height * sc)), Image.LANCZOS)
        if sg.get('mirror'): im = ImageOps.mirror(im)
        Wi, Hi = im.size
        (x0, y0, h0), (x1, y1, h1) = sg['kb']
        h0, h1 = min(h0, 1.0), min(h1, 1.0)   # crop never taller than the (cleaned) photo
        forbid = PHOTO_FORBID.get(sg['src'], [])
        if sg.get('mirror'): forbid = [(1 - b, y_, 1 - a, yy) for a, y_, b, yy in forbid]     # centres (fractions) and crop height (fraction of image height)
        rnd = random.Random(sg['f0'])
        ph = [rnd.random() * 6.28 for _ in range(4)]
        p = subprocess.Popen(['ffmpeg', '-threads', '4', '-filter_threads', '4', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1080x1920', '-r', str(FPS), '-i', '-',
                              '-vf', f"{sg.get('grade', 'eq=contrast=1.02:saturation=0.97')},format=yuv420p", *INTER, out], stdin=subprocess.PIPE)
        for f in range(n):
            u = f / max(1, n - 1); e = u * u * (3 - 2 * u) * 0.6 + u * 0.4
            ch = (h0 + (h1 - h0) * e) * Hi; cwid = ch * 9 / 16
            if cwid > Wi: cwid = Wi; ch = cwid * 16 / 9
            t = f / FPS
            jx = (3.0 * math.sin(2 * math.pi * 0.33 * t + ph[0]) + 1.6 * math.sin(2 * math.pi * 0.71 * t + ph[1])) * ch / 1920
            jy = (2.6 * math.sin(2 * math.pi * 0.29 * t + ph[2]) + 1.4 * math.sin(2 * math.pi * 0.63 * t + ph[3])) * ch / 1920
            cx = (x0 + (x1 - x0) * e) * Wi + jx; cy = (y0 + (y1 - y0) * e) * Hi + jy
            cx = min(max(cx, cwid / 2), Wi - cwid / 2); cy = min(max(cy, ch / 2), Hi - ch / 2)
            box = (cx - cwid / 2, cy - ch / 2, cx + cwid / 2, cy + ch / 2)
            for a, b_, c, d_ in forbid:
                if box[0] < c * Wi and box[2] > a * Wi and box[1] < d_ * Hi and box[3] > b_ * Hi:
                    p.kill(); raise SystemExit(f"{self.name}: {sg['src']} push-in at {sg['at']} frame {f} shows a forbidden region {a,b_,c,d_}")
            fr = im.resize((1080, 1920), Image.LANCZOS, box=box)   # Lanczos resample: less shimmer on chicken wire / grass than bicubic transform
            p.stdin.write(fr.tobytes())
        p.stdin.close(); p.wait()

    # ---------- captions / hook / pops ----------
    def captions(self):
        Wd = self.words; MA.MAX_WORDS = 4
        Wt = [dict(w=w['w'], s=w['os'], e=w['oe'], cue=w['line']) for w in Wd]
        ch = merge_short(MA.chunk(Wt, None)); ev = []
        if self.S.get('cap_groups'):   # exact caption chunks for given phrases (readable phrase breaks), rest unchanged
            cid = {}; k = 0
            for c in ch:
                for x in c: cid[id(x)] = k
                k += 1
            for ph in self.S['cap_groups']:
                i0 = find(Wd, ph); n_ = len(ph.split())
                for x in Wt[i0:i0 + n_]: cid[id(x)] = k
                k += 1
            ch = []
            for x in Wt:
                if ch and cid[id(ch[-1][-1])] == cid[id(x)]: ch[-1].append(x)
                else: ch.append([x])
        for i, c in enumerate(ch):
            s, e = c[0]['s'], c[-1]['e']
            if i + 1 < len(ch):
                nxt = ch[i + 1][0]['s']
                if nxt - e < 1.0: e = nxt   # caption stays up through pauses < 1 s
            e = max(e, s + 0.24)
            if i + 1 < len(ch): e = min(e, ch[i + 1][0]['s'])
            if i + 1 == len(ch): e = min(62.0, e + 0.5)
            ws = [x['w'] for x in c]
            k = MA.keyword(ws) if len(ws) >= 2 else None
            def hl(w):
                mm = re.match(r'^(\W*)(.*?)(\W*)$', w)
                return '%s{\\c%s}%s{\\c&H00FFFFFF&}%s' % (MA.esc(mm.group(1)), MA.YELLOW, MA.esc(mm.group(2)), MA.esc(mm.group(3)))
            toks = [hl(w) if j == k else MA.esc(w) for j, w in enumerate(ws)]
            width = MA.tw(' '.join(ws))
            if width > 1.2 * MA.MAX_W and len(ws) >= 2:   # long merged chunk -> two balanced lines (else shrink <=17%)
                cut = min(range(1, len(ws)), key=lambda q: max(MA.tw(' '.join(ws[:q])), MA.tw(' '.join(ws[q:]))))
                txt = ' '.join(toks[:cut]) + '\\N' + ' '.join(toks[cut:])
                width = max(MA.tw(' '.join(ws[:cut])), MA.tw(' '.join(ws[cut:])))
            else:
                txt = ' '.join(toks)
            sc = 100 if width <= MA.MAX_W else int(100 * MA.MAX_W / width)
            pop = '\\fscx%d\\fscy%d\\t(0,80,\\fscx%d\\fscy%d)' % (sc * 1.1, 110, sc, 100)
            cy = self.S.get('cap_y', MA.CAP_Y)   # one position for every event (no jump at host/B-roll cuts)
            ev.append(f'Dialogue: 0,{MA.ts(s)},{MA.ts(e)},Cap,,0,0,0,,{{\\an5\\pos({MA.CAP_X},{cy}){pop}}}{txt}')
        hdr = open(f'/workspace/tiktok/work_v2/assets/video6_dog_safety.ass').read().split('[Events]')[0]
        hdr += '[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'
        p = f'{self.dir}/{self.name}.ass'; open(p, 'w').write(hdr + '\n'.join(ev) + '\n')
        self.ass = p; self.nchunks = len(ch)
        # also an SRT for reference
        srt = []
        for i, c in enumerate(ch):
            f = lambda t: '%02d:%02d:%02d,%03d' % (int(t // 3600), int(t % 3600 // 60), int(t % 60), int(round(t % 1 * 1000)) % 1000)
            srt.append(f"{i+1}\n{f(c[0]['s'])} --> {f(c[-1]['e'])}\n{' '.join(x['w'] for x in c)}\n")
        open(f'{VID}/{self.name}.srt', 'w').write('\n'.join(srt))

    def pngs(self):
        lines, emoji, color = self.S['hook']
        hp, sz, dims = MA.make_hook(self.name, lines, emoji, color)
        self.hook = hp
        self.pops = []
        for k, pp in enumerate(self.S.get('pops', [])):
            nm = f'{self.name}_pop{k}'
            ph, _, _ = MA.make_hook(nm, pp['lines'], pp.get('emoji'), pp.get('color', (20, 20, 20, 235)), maxsize=pp.get('size', 80))
            i = find(self.words, pp['at']); t0 = self.words[i]['os'] - 0.04
            self.pops.append((ph, t0, t0 + pp.get('dur', 2.2), pp.get('y', 222)))

    # ---------- final assembly ----------
    def build(self):
        self.plan(); self.captions(); self.pngs()
        inputs = ['-i', self.render]; fc = []; vlabels = []; nin = 1
        z_alt = 0
        for j, sg in enumerate(self.segs):
            n = sg['f1'] - sg['f0']
            if sg['kind'] == 'A':
                # split by render pieces (trims create internal jump cuts)
                t0, t1 = sg['f0'] / FPS, sg['f1'] / FPS
                parts = []
                for a, b, r0 in self.rmap:
                    lo, hi = max(t0, a), min(t1, b)
                    if hi - lo > 0.02: parts.append((lo, hi, r0 + lo - a))
                fcur = sg['f0']
                for pi, (lo, hi, rs) in enumerate(parts):
                    fend = sg['f1'] if pi == len(parts) - 1 else round(hi * FPS)
                    nn = fend - fcur; fcur = fend
                    if nn <= 0: continue
                    z0 = sg.get('zoom', 1.0)   # >=1.2 = deliberate face punch-in (hides AI hands below the chest): keep it on every part
                    z = z0 if (pi == 0 or z0 >= 1.2) else (1.10 if z0 < 1.05 else 1.0)
                    zz = z * 1.035; fy = self.S.get('face_y', 760)
                    rf0 = round(rs * FPS)
                    ph = (j * 0.37) % 1
                    cx = f"(iw-1080)/2+7*sin(2*PI*(0.31*t+{ph:.2f}))+4*sin(2*PI*(0.73*t+{ph*2:.2f}))"
                    cy = f"min(max({fy}*({zz:.4f}-1)+6*sin(2*PI*(0.27*t+{ph*3:.2f}))+3*sin(2*PI*0.61*t),0),ih-1920)"
                    lab = f'a{j}_{pi}'
                    fc.append(f"[0:v]trim=start_frame={rf0}:end_frame={rf0+nn},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=3,trim=end_frame={nn},"
                              f"scale={round(1080*zz)//2*2}:{round(1920*zz)//2*2}:flags=bicubic,crop=1080:1920:x='{cx}':y='{cy}',setsar=1,format=yuv420p[{lab}]")
                    vlabels.append(lab)
            else:
                clip = self.prep_b(j, sg)
                inputs += ['-i', clip]; lab = f'b{j}'
                fc.append(f"[{nin}:v]setpts=PTS-STARTPTS,setsar=1,format=yuv420p[{lab}]"); nin += 1
                vlabels.append(lab)
        fc.append(''.join(f'[{l}]' for l in vlabels) + f"concat=n={len(vlabels)}:v=1:a=0[cat]")
        grade = self.S.get('grade', 'eq=contrast=1.03:saturation=0.95:gamma=0.99,colorbalance=rm=0.012:bm=-0.012')
        fc.append(f"[cat]{grade},noise=c0s=6:c0f=t,subtitles=filename={self.ass}:fontsdir={PF}[s0]")
        # hook (frame 0 -> ~3 s) and pops
        inputs += ['-loop', '1', '-framerate', str(FPS), '-t', '3', '-i', self.hook]
        fc.append(f"[{nin}:v]format=rgba,fade=out:st=2.75:d=0.25:alpha=1[hk]")
        fc.append(f"[s0][hk]overlay=0:222:eof_action=pass:enable='lt(t,3)'[s1]"); nin += 1; cur = 's1'
        for k, (ph, a, b, y) in enumerate(self.pops):
            inputs += ['-loop', '1', '-framerate', str(FPS), '-t', '62', '-i', ph]
            fc.append(f"[{cur}][{nin}:v]overlay=0:{y}:enable='between(t,{a:.2f},{b:.2f})'[p{k}]"); cur = f'p{k}'; nin += 1
        fc.append(f"[{cur}]tpad=stop_mode=clone:stop_duration=2,trim=end_frame={TOTAL_F},format=yuv420p[v]")
        # audio: narration pieces + inserted silences, plus quiet real ambience under chicken cutaways
        alabs = []
        for k, p in enumerate(self.pieces):
            if p[0] == 'r':
                fc.append(f"[0:a]atrim={p[1]:.4f}:{p[2]:.4f},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo[n{k}]")
            else:
                fc.append(f"anullsrc=r=48000:cl=stereo,atrim=0:{p[1]:.4f}[n{k}]")
            alabs.append(f'n{k}')
        fc.append(''.join(f'[{l}]' for l in alabs) + f"concat=n={len(alabs)}:v=0:a=1,apad[voice]")
        amb = []
        for j, sg in enumerate(self.segs):
            if sg['kind'] != 'B' or not (sg['src'] in ('ck', 'ckphoto') or sg['src'] in STOCK): continue   # ambience bed (audio only)
            d = (sg['f1'] - sg['f0']) / FPS; ss = sg.get('amb_ss', 4.0 + (j * 7.3) % 20)
            if not any(a <= ss and ss + d <= b for a, b in AMB_OK):
                ss = next(a + (j * 3.1) % max(0.01, b - a - d) for a, b in AMB_OK if b - a > d + 0.1)
            inputs += ['-ss', f'{ss:.3f}', '-t', f'{d*sg.get("speed",1)+0.3:.3f}', '-i', AMB_SRC]
            dl = int(sg['f0'] / FPS * 1000)
            sp = sg.get('speed', 1.0)
            fc.append(f"[{nin}:a]atempo={sp},atrim=0:{d:.3f},aresample=48000,aformat=channel_layouts=stereo,volume={AMB_VOL},afade=t=in:d=0.03,afade=t=out:st={max(0,d-0.04):.3f}:d=0.04,adelay={dl}|{dl}[m{j}]")
            amb.append(f'm{j}'); nin += 1
        if amb:
            fc.append('[voice]' + ''.join(f'[{l}]' for l in amb) + f"amix=inputs={1+len(amb)}:duration=first:normalize=0,alimiter=limit=0.97,atrim=0:62[a]")
        else:
            fc.append("[voice]atrim=0:62[a]")
        out = f'{VID}/{self.name}_final.mp4'
        open(f'{self.dir}/filter.txt', 'w').write(';\n'.join(fc))
        run(['ffmpeg', '-hide_banner', '-v', 'error', '-y', *inputs, '-filter_complex_script', f'{self.dir}/filter.txt',
             '-map', '[v]', '-map', '[a]', *ENC, out])
        run(['ffmpeg', '-hide_banner', '-v', 'error', '-y', '-i', out, *PHONE, f'{VID}/{self.name}_phone.mp4'])
        json.dump(dict(real_pct=self.real_pct, segs=[{k: v for k, v in s.items()} for s in self.segs],
                       pieces=self.pieces, words=self.words), open(f'{self.dir}/plan.json', 'w'), indent=1)
        return out

if __name__ == '__main__':
    import importlib.util
    sp = importlib.util.spec_from_file_location('spec', sys.argv[1]); mod = importlib.util.module_from_spec(sp); sp.loader.exec_module(mod)
    b = Build(mod.SPEC)
    if len(sys.argv) > 2 and sys.argv[2] == 'plan': b.plan()
    else: print(b.build())
