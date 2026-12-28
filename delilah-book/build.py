import re
from reportlab.pdfgen import canvas
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import Color, HexColor
from reportlab.lib.utils import simpleSplit
F='/usr/share/fonts/truetype/sand-box/google/Andika/'
pdfmetrics.registerFont(TTFont('A',F+'Andika-Regular.ttf'))
pdfmetrics.registerFont(TTFont('AB',F+'Andika-Bold.ttf'))
pdfmetrics.registerFont(TTFont('AI',F+'Andika-Italic.ttf'))
W=8.5*inch; M=0.5*inch
GREEN=HexColor('#5e7a5a'); INK=HexColor('#3a2a1a'); CREAM=HexColor('#fdf4e0')
src=open('story.md').read()
spreads=[b.strip() for b in re.split(r'\n## \d+\n',src)[1:]]
c=canvas.Canvas('Dear-Delilah.pdf',pagesize=(W,W),initialFontName='A')
c.setTitle('Dear Delilah: A Little Book About Your Mama'); c.setAuthor('Kelly Ferguson')
def img(p): c.drawImage(p,0,0,W,W)
def centered(lines,y,font,size,col,lead=1.25):
    c.setFillColor(col); c.setFont(font,size)
    for l in lines: c.drawCentredString(W/2,y,l); y-=size*lead
    return y
def panel(x,y,w,h,a=0.86):
    c.setFillColor(Color(1,0.97,0.9,alpha=a)); c.roundRect(x,y,w,h,18,stroke=0,fill=1)
# cover
img('art/cover.jpg')
panel(M,W-2.55*inch,W-2*M,2.15*inch,0.82)
y=centered(['Dear Delilah'],W-1.05*inch,'AB',48,INK)
y=centered(['A Little Book About Your Mama'],y-2,'AI',24,GREEN)
panel(W/2-1.6*inch,0.35*inch,3.2*inch,0.6*inch,0.85)
centered(['Kelly Ferguson'],0.55*inch,'AB',24,INK); c.showPage()
# title page
c.setFillColor(CREAM); c.rect(0,0,W,W,fill=1,stroke=0)
c.drawImage('art/spot.png',W/2-1.6*inch,1.5*inch,3.2*inch,3.2*inch,mask='auto')
y=centered(['Dear Delilah'],W-1.4*inch,'AB',44,INK)
y=centered(['A Little Book About Your Mama'],y-2,'AI',22,GREEN)
centered(['by Kelly Ferguson'],y-6,'A',20,INK); c.showPage()
# copyright
c.setFillColor(CREAM); c.rect(0,0,W,W,fill=1,stroke=0)
centered(["Dear Delilah: A Little Book About Your Mama","Text © 2026 Kelly Ferguson. All rights reserved.","© 2026 Kelly Ferguson. All rights reserved.","No part of this book may be reproduced without written permission."][0:1]+["© 2026 Kelly Ferguson. All rights reserved.","No part of this book may be reproduced without written permission."],2.4*inch,'A',11,INK,1.5); c.showPage()
# dedication
c.setFillColor(CREAM); c.rect(0,0,W,W,fill=1,stroke=0)
y=centered(['For Delilah,'],W-1.8*inch,'AB',26,GREEN)
y=centered(simpleSplit(open('dedication.txt').read().strip(),'AI',19,W-3*inch),y-14,'AI',19,INK,1.35)
y=centered(['Love, Aunt Kelly'],y-14,'AB',22,GREEN)
c.drawImage('art/spot.png',W/2-0.9*inch,0.7*inch,1.8*inch,1.8*inch,mask='auto'); c.showPage()
BOTTOM={7}
TALL={3,4,8,13}
for i,t in enumerate(spreads,1):
    img(f'art/s{i:02d}.jpg')
    size=20; maxw=W-2*M-0.5*inch
    paras=[p for p in t.split('\n') if p.strip()]
    while True:
        lines=[]
        for p in paras:
            p=p.replace('*','')
            lines+=simpleSplit(p,'A',size,maxw)
        h=len(lines)*size*1.16+0.3*inch
        if h<2.2*inch or size<=16: break
        size-=1
    if i in TALL: h=max(h,(0.36 if i!=8 else 0.3)*W)
    y0=(0.3*inch) if i in BOTTOM else (W-h if i in TALL else W-0.3*inch-h)
    panel(M-0.05*inch,y0,W-2*M+0.1*inch,h)
    c.setFillColor(INK); y=y0+h-(h-len(lines)*size*1.16)/2-size*0.85
    for l in lines:
        c.setFont('A',size); c.drawCentredString(W/2,y,l); y-=size*1.16
    c.setFont('A',10); c.setFillColor(INK); c.showPage()
# back
c.setFillColor(CREAM); c.rect(0,0,W,W,fill=1,stroke=0)
blurb=open('blurb.md').read().strip()
y=centered(['Dear Delilah'],W-1.0*inch,'AB',30,GREEN)
y=centered(simpleSplit(blurb,'A',17,W-2.2*inch),y-16,'A',17,INK,1.35)
c.drawImage('art/spot.png',0.8*inch,0.6*inch,2.2*inch,2.2*inch,mask='auto')
c.setFont('AB',16); c.setFillColor(GREEN); c.drawString(3.2*inch,1.7*inch,'Kelly Ferguson')
c.setFillColor(HexColor('#ffffff')); c.rect(W-0.6*inch-2*inch,0.5*inch,2*inch,1.2*inch,fill=1,stroke=0)
c.showPage(); c.save()
