from PIL import Image, ImageDraw, ImageFont
import subprocess
exec(open("build.py").read().split("# Dramatization")[0])
bg=Image.new("RGB",(1080,1920),PAPER); post=Image.open("/workspace/patchwork/posts/2026-10-23/post-4x5.png").convert("RGB").resize((1000,1250),Image.LANCZOS)
bg.paste(post,(40,335)); bg.save(O+"reel_base.png")
lines=["See it first.","Then decide.","patchwork.grok.me"]
for i in range(3):
    im=Image.new("RGBA",(1080,1920));d=ImageDraw.Draw(im)
    for j in range(i+1):
        if j<2: pill(d,(540,1620+j*0) if False else (540,40+j*0),"",font(BR,10,720),(0,0,0,0),(0,0,0,0),anchor="c") if False else None
    y=1610
    if i>=0: pill(d,(540,120),"See your new site first.",font(BR,62,720),PUR+(255,),PAPER,anchor="c")
    if i>=1: pill(d,(540,y),"Then decide.",font(BR,62,720),INK+(255,),PAPER,anchor="c")
    if i>=2: pill(d,(540,y+120),"patchwork.grok.me",font(OU,50,600),LIME+(255,),INK,anchor="c")
    im.save(O+f"reel_t{i}.png")
