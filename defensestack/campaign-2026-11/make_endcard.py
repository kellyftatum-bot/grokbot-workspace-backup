# "The Night Before" end card: "Walk in ready." + logo + defensestackhq.com. 1080x1920 and 1080x1080.
import sys;sys.path.insert(0,'.')
from ds_lib import *
def build(W,H,out):
    im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im);tall=H>W
    hf=f(150 if tall else 130,850);t="WALK IN READY."
    while d.textlength(t,font=hf)>W-140: hf=f(hf.size-2,850)
    lw=640 if tall else 520;lg=logo.resize((lw,int(lw*.3)),Image.LANCZOS)
    cy=H//2-(80 if tall else 60)
    d.text((W/2,cy),t,font=hf,fill=WH,anchor='mm')
    d.rectangle((W/2-70,cy+hf.size*0.75,W/2+70,cy+hf.size*0.75+10),fill=RED)
    im.paste(lg,(W//2-lw//2,int(cy+hf.size*0.75+70)))
    d.text((W/2,H-(260 if tall else 120)),"DEFENSESTACKHQ.COM",font=f(52 if tall else 46,850),fill=WH,anchor='mm')
    save(im,out)
build(1080,1920,'endcard-9x16.png');build(1080,1080,'endcard-1x1.png')
