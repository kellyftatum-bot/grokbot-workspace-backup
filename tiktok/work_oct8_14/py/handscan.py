# Frame-level AI-hand scan of a spec's raw HeyGen render vs the host-shot crop windows.
# usage: python3 py/handscan.py specs/<name>.py [zz ...]     (zz = displayed zoom incl. engine's x1.035; default: each seg's own)
import numpy as np, sys, os, subprocess, importlib.util
from PIL import Image, ImageFilter
sys.path.insert(0, '/workspace/tiktok/work_oct8_14/py'); import engine as E
sp = importlib.util.spec_from_file_location('spec', sys.argv[1]); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
b = E.Build(m.SPEC); b.plan()
cache = f'/tmp/handscan_{b.name}.npy'
if not os.path.exists(cache) or os.path.getmtime(cache) < os.path.getmtime(b.render):
    W, H = 270, 480; fs = W * H * 3
    raw = subprocess.run(['ffmpeg', '-threads', '4', '-v', 'error', '-i', b.render, '-vf', f'fps=25,scale={W}:{H}', '-pix_fmt', 'yuv444p', '-f', 'rawvideo', '-'], capture_output=True).stdout
    n = len(raw) // fs; a = np.frombuffer(raw, np.uint8)[:n * fs].reshape(n, 3, H, W)
    Y, U, V = a[:, 0].astype(np.int16), a[:, 1].astype(np.int16), a[:, 2].astype(np.int16)
    np.save(cache, np.packbits((V >= 138) & (V <= 175) & (U >= 85) & (U <= 128) & (Y > 70), axis=-1))
sk = np.unpackbits(np.load(cache), axis=-1)[:, :, :270].astype(bool); n = len(sk)
base = np.median(sk[::5].astype(np.uint8), axis=0) > 0.5
based = np.array(Image.fromarray((base * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9))) > 0
R0 = 270   # only rows below ~1080 render px (under the chin) can gain skin from a hand
hm = []
for i in range(n):
    x = Image.fromarray(((sk[i] & ~based) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
    x = np.array(x) > 0; x[:R0] = False; hm.append(x)
fy = b.S.get('face_y', 760)
def win(zz):
    top = min(max(fy * (zz - 1), 0), 1920 * zz - 1920) / zz; bot = top + 1920 / zz; l = (1080 - 1080 / zz) / 2
    return int(l / 4), int(top / 4), int((1080 - l) / 4), int(bot / 4)
ZZ = [float(z) for z in sys.argv[2:]]
tot = 0
ALL = os.environ.get('HS_ALL')
if ALL:   # scan the whole output timeline as if every frame were a host frame (to plan where host shots can go)
    b.segs = [dict(kind='A', f0=0, f1=E.TOTAL_F, zoom=float(ALL) / 1.035)]
for sg in b.segs:
    if sg['kind'] != 'A': continue
    zs = ZZ or [sg.get('zoom', 1.0) * 1.035]
    for z in zs:
        hits = []
        for f in range(sg['f0'], sg['f1']):
            t = f / 25
            for a, bb, r0 in b.rmap:
                if a <= t < bb + 1e-6: rt = r0 + t - a; break
            rf = int(round(rt * 25))
            if rf >= n: continue
            l, tp, r, bt = win(z); c = hm[rf][tp:bt + 3, max(0, l - 3):r + 3].sum()
            if c >= 8: hits.append(f'{t:.2f}:{c}')
        if not ZZ or z == zs[0]: pass
        tot += len(hits) if not ZZ else 0
        print(f"A {sg['f0']/25:5.2f}-{sg['f1']/25:5.2f} zz {z:.3f}: {len(hits)} hand frames {' '.join(hits)}")
print('TOTAL hand frames at spec zooms:', tot if not ZZ else 'n/a')
