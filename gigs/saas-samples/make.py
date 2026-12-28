from PIL import Image, ImageDraw, ImageFont
F="/usr/share/fonts/truetype/sand-box/google/Inter Tight/InterTight-VariableFont_wght.ttf"
INK=(15,17,21); INK2=(26,29,36); LINE=(44,48,58); W=(242,243,245); G=(150,155,165); AMB=(255,176,0)
def f(sz,w="Bold"):
    t=ImageFont.truetype(F,sz)
    try: t.set_variation_by_name(w)
    except Exception: pass
    return t
def check(d,cx,cy,r,col=INK,bg=AMB,wd=None):
    d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=bg); wd=wd or max(4,r//5)
    d.line([(cx-r*.45,cy+r*.02),(cx-r*.12,cy+r*.35),(cx+r*.48,cy-r*.32)],fill=col,width=wd,joint="curve")
def logo(d,x,y,s=34):
    d.rounded_rectangle([x,y,x+s,y+s],s//4,fill=W)
    d.rounded_rectangle([x+s*.28,y+s*.28,x+s*.72,y+s*.72],s//8,fill=INK)
    d.text((x+s+14,y+s/2),"Flowly",font=f(int(s*.95)),fill=W,anchor="lm")
# 1: big headline
im=Image.new("RGB",(1080,1080),INK); d=ImageDraw.Draw(im)
logo(d,80,80)
d.text((80,380),"One click.",font=f(150),fill=W,anchor="ls")
d.text((80,560),"Done.",font=f(150),fill=AMB,anchor="ls")
check(d,840,500,110)
d.text((80,680),"Setup that takes care of itself,",font=f(44,"Regular"),fill=G)
d.text((80,736),"so you can get back to the work.",font=f(44,"Regular"),fill=G)
d.line([(80,920),(1000,920)],fill=LINE,width=2)
d.text((80,980),"Launching soon  ·  flowly.example",font=f(34,"Medium"),fill=G,anchor="lm")
im.save("saas-1-one-click-1080.png")
# 2: UI card
im=Image.new("RGB",(1080,1080),INK); d=ImageDraw.Draw(im)
logo(d,80,80)
d.text((80,250),"Less setup.",font=f(84),fill=W); d.text((80,345),"More relief.",font=f(84),fill=W)
cx0,cy0,cx1,cy1=140,480,940,980
d.rounded_rectangle([cx0+8,cy0+14,cx1+8,cy1+14],36,fill=(8,9,12))
d.rounded_rectangle([cx0,cy0,cx1,cy1],36,fill=INK2,outline=LINE,width=2)
for i,c in enumerate([(70,74,84)]*3): d.ellipse([cx0+36+i*30,cy0+34,cx0+54+i*30,cy0+52],fill=c)
d.text((cx0+50,cy0+100),"Connect your workspace",font=f(44),fill=W)
for i,t in enumerate(["Import projects","Sync your team","Turn on reminders"]):
    y=cy0+175+i*64; check(d,cx0+68,y+16,17,INK,(70,74,84),4); d.text((cx0+104,y+16),t,font=f(32,"Regular"),fill=G,anchor="lm")
d.rounded_rectangle([cx0+50,cy1-110,cx1-50,cy1-40],20,fill=AMB)
d.text(((cx0+cx1)/2,cy1-75),"Set it up in one click",font=f(36),fill=INK,anchor="mm")
im.save("saas-2-ui-card-1080.png")
# 3: story
im=Image.new("RGB",(1080,1920),INK); d=ImageDraw.Draw(im)
logo(d,80,140,44)
d.rounded_rectangle([80,330,420,400],35,outline=AMB,width=3)
d.text((250,365),"NOW LIVE",font=f(34),fill=AMB,anchor="mm")
for i,t in enumerate(["The busywork","just got","done for you."]):
    d.text((80,470+i*150),t,font=f(128),fill=AMB if i==2 else W)
check(d,540,1220,150,wd=26)
d.text((540,1460),"Click once. Breathe out.",font=f(52,"Medium"),fill=W,anchor="mm")
d.text((540,1530),"Flowly handles the rest.",font=f(46,"Regular"),fill=G,anchor="mm")
d.rounded_rectangle([200,1660,880,1770],55,fill=AMB)
d.text((540,1715),"Try Flowly",font=f(48),fill=INK,anchor="mm")
im.save("saas-3-story-launch-1080x1920.png")
# phone preview
ims=[Image.open(p) for p in ["saas-1-one-click-1080.png","saas-2-ui-card-1080.png","saas-3-story-launch-1080x1920.png"]]
s=[i.resize((360,int(360*i.height/1080))) for i in ims]
b=Image.new("RGB",(360*3+80,640+40),(60,60,60)); x=20
for i in s: b.paste(i,(x,20)); x+=380
b.save("_phone-preview.png")
