import sys,os,gc
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from multiprocessing import Pool
OUT="/workspace/stephanies-shirts/designs/"
def job(arg):
    slug,vi,ver=arg
    from v2fonts import V2,PAL
    from lib import save
    tag="v2a" if vi==0 else "v2b"; d=f"{OUT}{slug}/{tag}"; os.makedirs(d,exist_ok=True)
    im=V2[slug][vi](PAL[ver]); p=f"{d}/{slug}_{tag}_{ver}-ink_4500x5400.png"
    assert im.size==(4500,5400); save(im,p); bb=im.getbbox(); return f"{p} bbox={bb}"
if __name__=="__main__":
    from v2fonts import V2
    slugs=sys.argv[1:] or list(V2)
    jobs=[(s,v,ver) for s in slugs for v in (0,1) for ver in ("dark","light")]
    with Pool(int(os.environ.get("NP","4"))) as p:
        for r in p.imap_unordered(job,jobs): print(r,flush=True)
