# "Free & grant-funded tools" link card, 1200x627 + 1080x1350. LAYOUT ONLY.
# FINAL. Verified live Fri Oct 30, 2026 9:11 AM MT: https://defensestackhq.com/free-and-grant-funded-tools/ (page "Checked Oct 30, 2026"),
# https://www.longeye.com/public-defense-grant , https://www.framecounsel.com/pricing . All figures match Gerard's note.
# Do not add vendor logos; tool names only, with listing context.
import sys;sys.path.insert(0,'.')
from ds_lib import *
DRAFT=False
URL="DEFENSESTACKHQ.COM/FREE-AND-GRANT-FUNDED-TOOLS"
SUB="Two vendor programs, terms read on each vendor's own page."
TOOLS=["Longeye: $50,000 Public Defense Grant. A full year of the platform for approved PD offices and legal-defense nonprofits. No obligation.",
       "FrameCounsel: Public Defender Pilot. 6 months free, then $49/seat/mo. Volume pricing at 8+ seats."]
def tag(d,W,M,y):
    if DRAFT:
        t="DRAFT · WAITING ON GERARD";ft=f(22,850);w=d.textlength(t,font=ft)+30
        d.rectangle((W-M-w,y,W-M,y+40),fill=RED);d.text((W-M-w/2,y+20),t,font=ft,fill=WH,anchor='mm')
def rows(d,M,W,y,sz):
    ft=f(sz,700)
    for t in TOOLS:
        d.rectangle((M,y+6,M+10,y+sz),fill=RED)
        for l in wrap(d,t,ft,W-2*M-30): d.text((M+30,y),l,font=ft,fill=RL if DRAFT else WH);y+=int(sz*1.3)
        y+=int(sz*.4)
    return y
def foot(d,M,W,H,sz):
    fy=H-int(sz*2.6);d.rectangle((M,fy,W-M,fy+4),fill=RED)
    while d.textlength(URL,font=f(sz,850))>W-2*M: sz-=1
    d.text((M,fy+18),URL,font=f(sz,850),fill=RL if DRAFT else WH)
    nf=f(int(sz*.7),600)
    if d.textlength(URL,font=f(sz,850))+d.textlength("Confirm terms with the vendor. Not legal advice.",font=nf)+40<W-2*M: d.text((W-M,fy+22),"Confirm terms with the vendor. Not legal advice.",font=nf,fill=SOFT,anchor='ra');return fy
    d.text((M,fy-nf.size-16),"Confirm terms with the vendor. Not legal advice.",font=nf,fill=SOFT);return fy-nf.size-16
# 1200x627
W,H,M=1200,627,56;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
lg=logo.resize((300,90),Image.LANCZOS);im.paste(lg,(M-18,20));tag(d,W,M,45)
y=headline(d,M,W,130,["FREE & GRANT-FUNDED","TOOLS FOR PD OFFICES."],70)+14
y=para(d,M,W,y,SUB,26,600,RL if DRAFT else SOFT)+14;y=rows(d,M,W,y,26)
assert y<foot(d,M,W,H,32)-4;save(im,'tools-card-1200x627.png')
# 1080x1350
W,H,M=1080,1350,70;im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
y=header(im,d,W,M,40,360,badge="FROM VENDOR PAGES")+30;tag(d,W,M,y);y+=90
y=headline(d,M,W,y,["FREE &","GRANT-FUNDED","TOOLS FOR","PD OFFICES."],104)+30
y=para(d,M,W,y,SUB,32,600,RL if DRAFT else SOFT)+30;y=rows(d,M,W,y,34)
assert y<foot(d,M,W,H,36)-4;save(im,'tools-card-1080x1350.png')
