import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont
OUT="/workspace/stephanies-shirts/designs/"
A="/home/box/agent-data/agents/7b3d5fd1-e5e7-4016-b8b9-d60682ad871b/assets/"
D=[("monday","Monday Survivor","5cf742e47a95b3792318a5416102517b28e6be6fc50658108ead4b58c5cd76a7.jpg",150),
   ("im-fine","I'm Fine. Everything's Fine.","5fef019c2a7f05e5e9eec54e1c8bf4640e1adcd2984498e83bdd0ea432803c3a.jpg",128),
   ("holiday-shopping","Holiday Shopping Meltdown","3cbea138f8b977f8738f9148f7188396bf5d057ab2f2e3b510afca9b9c82e72e.jpg",190),
   ("wine-oclock","Wine O'Clock Somewhere","a19ef974abf6d19f13064d41c046e520bbc21cf9c43876ee412f44164b49062d.jpg",110),
   ("thanksgiving-aftermath","Hosted Thanksgiving. Never Again.","204ec8e82d391a2a56b61399bb643c10f28e9cdddde59cc2c8f88a1b9c2af419.jpg",130),
   ("tangled-lights","Tangled Lights, Tangled Life","2c368b3f9dc77b7ec581e7a396a799f79ecc78402d92e19e609ee2cf2b74f3ad.jpg",128)]
def tee(color,size=1200):
    w=size; h=int(size*1.06); im=Image.new("RGBA",(w,h),(0,0,0,0)); d=ImageDraw.Draw(im); s=w/100
    pts=[(33,4),(42,7),(50,8),(58,7),(67,4),(94,17),(86,36),(78,32),(78,104),(22,104),(22,32),(14,36),(6,17)]
    d.polygon([(x*s,y*s) for x,y in pts],fill=color)
    d.chord([40*s,1*s,60*s,15*s],0,180,fill=(0,0,0,0))
    d.arc([40*s,0*s,60*s,16*s],0,180,fill=tuple(max(0,c-25) for c in color[:3]),width=int(1.4*s))
    return im
def mock(design,shirt,bgcol=(214,214,210)):
    t=tee(shirt); bg=Image.new("RGBA",t.size,bgcol+(255,)); bg.alpha_composite(t)
    pw=int(t.width*0.50); ph=int(pw*5400/4500)
    bg.alpha_composite(design.resize((pw,ph),Image.LANCZOS),((t.width-pw)//2,int(t.height*0.17)))
    return bg
thumbs=[]
for slug,title,f,x0 in D:
    od=f"{OUT}doll-{slug}/"; os.makedirs(od,exist_ok=True)
    up=f"{OUT}src-photos/upscaled/doll-{slug}_x4.png"
    cands=[f"{OUT}src-photos/doll-{slug}.jpg", A+f]
    hit=[c for c in cands if os.path.exists(c)]
    if not hit: print("MISSING source for",slug,"->",cands[0]); continue
    src=Image.open(hit[0]).convert("RGB"); src.save(f"{od}doll-{slug}_source.jpg",quality=95)
    k=src.width/1024; x0=int(x0*k); ph=src.crop((x0,0,x0+int(768*k),src.height))
    if os.path.exists(up):
        big=Image.open(up).convert("RGB").resize((4500,3375),Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2,percent=40,threshold=3)); how="Real-ESRGAN x4"
    else:
        big=ph.resize((4500,3375),Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=4,percent=60,threshold=2)); how="Lanczos"
    # light film grain
    import numpy as np
    a=np.asarray(big).astype(np.float32); rng=np.random.default_rng(7)
    g=rng.normal(0,5.0,(a.shape[0]//2+1,a.shape[1]//2+1)).astype(np.float32).repeat(2,0).repeat(2,1)[:a.shape[0],:a.shape[1]]
    big=Image.fromarray(np.clip(a+g[...,None],0,255).astype(np.uint8)); print(slug,how)
    canvas=Image.new("RGBA",(4500,5400),(0,0,0,0)); canvas.paste(big.convert("RGBA"),(0,0))
    canvas.save(f"{od}doll-{slug}_4500x5400.png",dpi=(300,300),optimize=True)
    small=canvas.resize((900,1080),Image.LANCZOS)
    mk=[mock(small,(255,255,255)),mock(small,(28,28,28))]
    m=Image.new("RGB",(mk[0].width*2+40,mk[0].height),(214,214,210)); m.paste(mk[0],(0,0)); m.paste(mk[1],(mk[0].width+40,0))
    m.save(f"{od}doll-{slug}_mockup.png"); thumbs.append((title,ph.resize((768,576),Image.LANCZOS))); print("built",slug,flush=True)
# contact sheet 3x2
fp="/workspace/stephanies-shirts/fonts"
import glob,sys
if len(thumbs)<6: print("only",len(thumbs),"sources found; contact sheet skipped"); sys.exit(1)
fb=[p for p in glob.glob(fp+"/**/*.ttf",recursive=True) if "ArchivoBlack" in p][0]
F=ImageFont.truetype(fb,34); T=ImageFont.truetype(fb,52)
cw,chh=768,576+90; sheet=Image.new("RGB",(3*cw+4*30,2*chh+3*30+90),(244,235,216)); d=ImageDraw.Draw(sheet)
d.text((30,25),"Stephanie's Shirts - Doll Reactions (6 new)",font=T,fill=(42,31,26))
for i,(title,ph) in enumerate(thumbs):
    x=30+(i%3)*(cw+30); y=110+(i//3)*(chh+30)
    sheet.paste(ph,(x,y)); d.text((x,y+590),f"{i+1}. {title}",font=F,fill=(42,31,26))
sheet.save(OUT+"doll-contact-sheet.png"); print("sheet ok")
