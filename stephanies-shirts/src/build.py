import sys,os,gc
sys.path.insert(0,os.path.dirname(__file__))
from designs import *
from PIL import Image, ImageDraw
OUT="/workspace/stephanies-shirts/designs/"
def tee(color,size=1200):
    w=size; h=int(size*1.06); im=Image.new("RGBA",(w,h),(0,0,0,0)); d=ImageDraw.Draw(im)
    s=w/100
    pts=[(33,4),(42,7),(50,8),(58,7),(67,4),(94,17),(86,36),(78,32),(78,104),(22,104),(22,32),(14,36),(6,17)]
    d.polygon([(x*s,y*s) for x,y in pts],fill=color)
    d.chord([40*s,1*s,60*s,15*s],0,180,fill=(0,0,0,0)) 
    d.arc([40*s,0*s,60*s,16*s],0,180,fill=tuple(max(0,c-25) for c in color[:3]),width=int(1.4*s))
    return im
def mock(design,shirt,bgcol=(214,214,210)):
    t=tee(shirt); bg=Image.new("RGBA",t.size,bgcol+(255,)); bg.alpha_composite(t)
    pw=int(t.width*0.50); ph=int(pw*5400/4500)
    dz=design.resize((pw,ph),Image.LANCZOS)
    bg.alpha_composite(dz,((t.width-pw)//2,int(t.height*0.17)))
    return bg
names=sys.argv[1:] or list(DESIGNS)
for n in names:
    os.makedirs(OUT+n,exist_ok=True)
    mk=[]
    for ver,shirt in (("dark",(239,228,205)),("light",(28,28,28))):
        im=DESIGNS[n](PAL[ver]); save(im,f"{OUT}{n}/{n}_{ver}-ink_4500x5400.png")
        mk.append(mock(im,shirt)); del im; gc.collect()
    m=Image.new("RGB",(mk[0].width*2+40,mk[0].height),(214,214,210)); m.paste(mk[0],(0,0)); m.paste(mk[1],(mk[0].width+40,0))
    m.save(f"{OUT}{n}/{n}_mockup.png"); print("built",n,flush=True)
