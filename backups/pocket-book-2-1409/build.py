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
GREEN=HexColor('#5b6b1f'); INK=HexColor('#3a2a1a'); CREAM=HexColor('#fdf4e0')
src=open('story.md').read()
spreads=[b.strip() for b in re.split(r'\n## \d+\n',src)[1:]]
c=canvas.Canvas('Pocket-Meets-Cody.pdf',pagesize=(W,W),initialFontName='A')
c.setTitle("The Adventures of Pocket: Pocket Meets Cody"); c.setAuthor('Kelly Ferguson')
def img(p): c.drawImage(p,0,0,W,W)
def centered(lines,y,font,size,col,lead=1.25):
    c.setFillColor(col); c.setFont(font,size)
    for l in lines: c.drawCentredString(W/2,y,l); y-=size*lead
    return y
def panel(x,y,w,h,a=0.86):
    c.setFillColor(Color(1,0.97,0.9,alpha=a)); c.roundRect(x,y,w,h,18,stroke=0,fill=1)
# cover
img('art/cover.jpg')
panel(M,W-2.0*inch,W-2*M,1.6*inch,0.82)
y=centered(['The Adventures of Pocket'],W-0.85*inch,'AB',22,GREEN)
y=centered(["Pocket Meets Cody"],y-14,'AB',46,INK,1.1)
panel(W/2-1.6*inch,0.35*inch,3.2*inch,0.6*inch,0.85)
centered(['Kelly Ferguson'],0.55*inch,'AB',24,INK); c.showPage()
# title page
c.setFillColor(CREAM); c.rect(0,0,W,W,fill=1,stroke=0)
c.drawImage('art/spot.png',W/2-1.6*inch,1.5*inch,3.2*inch,3.2*inch,mask='auto')
y=centered(['The Adventures of Pocket'],W-1.3*inch,'AB',22,GREEN)
y=centered(["Pocket Meets Cody"],y-10,'AB',40,INK,1.1)
centered(['by Kelly Ferguson'],y-6,'A',20,INK); c.showPage()
# copyright
c.setFillColor(CREAM); c.rect(0,0,W,W,fill=1,stroke=0)
centered(["The Adventures of Pocket: Pocket Meets Cody","© 2026 Kelly Ferguson. All rights reserved.","No part of this book may be reproduced without written permission.","","From the world of Blame it on Cody!!!!"],2.4*inch,'A',11,INK,1.5); c.showPage()
# dedication
c.setFillColor(CREAM); c.rect(0,0,W,W,fill=1,stroke=0)
P=[p.split('\n') for p in open('dedication.txt').read().strip().split('\n\n')]
y=centered([P[0][0]],W-1.2*inch,'AB',24,GREEN)
y=centered(simpleSplit(P[0][1],'AI',17,W-2*inch),y-2,'AI',17,INK)
y=centered(simpleSplit(P[1][0],'AI',16,W-2.4*inch),y-14,'AI',16,INK,1.35)
y=centered([P[2][0]],y-12,'AI',17,INK)
y=centered([P[2][1]],y-2,'AB',20,GREEN)
c.drawImage('art/spot.png',W/2-0.75*inch,0.45*inch,1.5*inch,1.5*inch,mask='auto'); print('ded bottom y in',y/72)
c.showPage()
BOTTOM=set()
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
    y0=(0.3*inch) if i in BOTTOM else W-0.3*inch-h
    panel(M-0.05*inch,y0,W-2*M+0.1*inch,h)
    c.setFillColor(INK); y=y0+h-0.18*inch-size*0.85
    for l in lines:
        c.setFont('A',size); c.drawCentredString(W/2,y,l); y-=size*1.16
    c.setFont('A',10); c.setFillColor(INK); c.showPage()
# back
c.setFillColor(CREAM); c.rect(0,0,W,W,fill=1,stroke=0)
blurb=open('blurb.md').read().strip()
y=centered(['The Adventures of Pocket'],W-1.0*inch,'AB',26,GREEN)
y=centered(simpleSplit(blurb,'A',17,W-2.2*inch),y-16,'A',17,INK,1.35)
c.drawImage('art/spot.png',0.8*inch,0.6*inch,2.2*inch,2.2*inch,mask='auto')
c.setFont('AI',13); c.setFillColor(GREEN)
c.drawString(3.3*inch,2.0*inch,'From the world of'); c.setFont('AB',16); c.drawString(3.3*inch,1.7*inch,'Blame it on Cody!!!!')
c.setFillColor(HexColor('#ffffff')); c.rect(W-0.6*inch-2*inch,0.5*inch,2*inch,1.2*inch,fill=1,stroke=0)
c.showPage(); c.save()
