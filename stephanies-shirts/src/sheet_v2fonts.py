import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
from v2fonts import FONTS_USED, V2
from lib import font
OUT="/workspace/stephanies-shirts/designs/"
HDB=(142,159,181); MG=(104,104,78)   # Heather Dusty Blue (dark ink), Military Green (light ink)
def tee(color,size):
    w=size; h=int(size*1.06); im=Image.new("RGBA",(w,h),(0,0,0,0)); d=ImageDraw.Draw(im); s=w/100
    pts=[(33,4),(42,7),(50,8),(58,7),(67,4),(94,17),(86,36),(78,32),(78,104),(22,104),(22,32),(14,36),(6,17)]
    d.polygon([(x*s,y*s) for x,y in pts],fill=color); d.chord([40*s,1*s,60*s,15*s],0,180,fill=(0,0,0,0))
    d.arc([40*s,0*s,60*s,16*s],0,180,fill=tuple(max(0,c-25) for c in color[:3]),width=int(1.4*s)); return im
def mock(path,shirt,size=560):
    t=tee(shirt,size); bg=Image.new("RGBA",t.size,(226,224,218,255)); bg.alpha_composite(t)
    pw=int(t.width*0.50); ph=int(pw*5400/4500)
    dz=Image.open(path).convert("RGBA"); dz.draft=None; dz=dz.resize((pw,ph),Image.LANCZOS)
    bg.alpha_composite(dz,((t.width-pw)//2,int(t.height*0.17))); return bg
slugs=sys.argv[1:] or list(V2)
CUR={"festive-ish":"Shrikhand","social-battery":"Archivo Black + Pacifico","friendsmas-committee":"Archivo Black + Shrikhand + Pacifico",
"too-many-ornaments":"Archivo Black + Shrikhand","dogs-christmas-list":"Caveat","breast-or-thigh":"Bowlby One + Archivo Black",
"sourdough-hands":"Archivo Black + Pacifico + Shrikhand","wiener-walker":"Archivo Black + Shrikhand","yule-log":"Pacifico + Shrikhand",
"i-do-it-for-the-hos":"Archivo Black + Shrikhand + Pacifico"}
TS=560; G=24; colw=TS*2+G; LW=470
rh=int(TS*1.06)+150; Wd=LW+3*colw+4*60; Hd=230+rh*len(slugs)
S=Image.new("RGB",(Wd,Hd),(245,242,236)); d=ImageDraw.Draw(S)
d.text((40,36),"Stephanie's Shirts \u2014 font refresh: current vs v2a vs v2b",font=font("archivo",60),fill=(42,31,26))
d.text((40,120),"Each pair: Heather Dusty Blue tee with the dark-ink file  |  Military Green tee with the light-ink file",font=font("archivo",34),fill=(110,100,90))
for i,s in enumerate(slugs):
    y=200+i*rh
    d.text((30,y+TS*0.40),f"{i+1}.",font=font("archivo",44),fill=(42,31,26))
    for j,part in enumerate(s.split("-")): d.text((30,y+TS*0.40+60+j*44),part+("-" if j<len(s.split("-"))-1 else ""),font=font("archivo",36),fill=(42,31,26))
    vers=[("current",f"{OUT}{s}/{s}_{{}}-ink_4500x5400.png",CUR[s]),
          ("v2a",f"{OUT}{s}/v2a/{s}_v2a_{{}}-ink_4500x5400.png",FONTS_USED[s][0]),
          ("v2b",f"{OUT}{s}/v2b/{s}_v2b_{{}}-ink_4500x5400.png",FONTS_USED[s][1])]
    for k,(lab,pat,fn) in enumerate(vers):
        x=LW+60+k*(colw+60)
        S.paste(mock(pat.format("dark"),HDB,TS).convert("RGB"),(x,y)); S.paste(mock(pat.format("light"),MG,TS).convert("RGB"),(x+TS+G,y))
        d.text((x,y+int(TS*1.06)+12),lab.upper(),font=font("archivo",40),fill=(179,54,43) if lab!="current" else (90,90,90))
        d.text((x,y+int(TS*1.06)+66),fn,font=font("archivo",28),fill=(42,31,26))
out=OUT+("font-refresh-sheet.png" if not sys.argv[1:] else "_preview.png")
S.save(out); print(out,S.size)
