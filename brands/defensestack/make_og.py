from PIL import Image,ImageDraw,ImageFont
import numpy as np
FP="/usr/share/fonts/truetype/sand-box/google/Inter/Inter-VariableFont_opsz,wght.ttf"
def f(sz,w):
    ft=ImageFont.truetype(FP,sz)
    try: ft.set_variation_by_axes([min(32,max(14,sz)),w])
    except Exception: pass
    return ft
BG=(31,31,31);RED=(214,40,40);WH=(255,255,255);MU=(91,101,115)
W,H=1200,630;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
ic=Image.open('stripe-icon.png').convert('RGB');a=np.array(ic).astype(int);m=np.abs(a-a[2,2]).sum(2)<18;a[m]=BG
ic=Image.fromarray(a.astype(np.uint8)).crop((90,90,422,422)).resize((190,190),Image.LANCZOS)
im.paste(ic,((W-190)//2,52))
wf=f(74,850);d.text((W/2,262),"DEFENSESTACK",font=wf,fill=WH,anchor='mt')
d.rectangle((W/2-60,368,W/2+60,376),fill=RED)
tf=f(36,600)
for i,l in enumerate(["The neutral directory of AI tools","for criminal defense"]): d.text((W/2,400+i*46),l,font=tf,fill=(225,228,232),anchor='mt')
d.text((W/2,512),"DEFENSESTACKHQ.COM",font=f(26,700),fill=(140,148,160),anchor='mt')
d.rectangle((0,0,14,H),fill=RED)
im.save('og-image.png',optimize=True)
print(d.textlength("DEFENSESTACK",font=wf),d.textlength("The neutral directory of AI tools for criminal defense",font=tf))
im.resize((300,158),Image.LANCZOS).save('/workspace/og_thumb.png')
