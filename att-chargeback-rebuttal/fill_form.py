import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
F='/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'
BLUE=(0,0,170)
A1='Disagree. All merchandise was returned to AT&T on Nov 13, 2026. AT&T confirmed in writing on Dec 10, 2026 that all three devices were received. See attached statement.'
A3='Disagree. AT&T misstates the sale as an in-store PIN purchase. It was a door-to-door sale at my home. See statement.'
A4='Disagree. No paper contract or notice of cancellation rights was provided at the door; the representatives had only a tablet and could not print. AT&T\'s order emails contain no three-business-day cancellation notice. See statement.'
A7='Timely cancellation Nov 4, 2026; credit of $178.80 owed under 15 U.S.C. 1666 and 12 CFR 1026.13(a)(3). See attached statement.'
ADD='See attached Cardholder Rebuttal Statement (2 pages) and exhibits (Exhibits A-K, 16 pages).'

def line_fit(path, approx_y, x0, x1):
    g=cv2.imread(path,0); bw=(g<140).astype(np.uint8)
    ker=cv2.getStructuringElement(cv2.MORPH_RECT,(120,1))
    hl=cv2.morphologyEx(bw,cv2.MORPH_OPEN,ker)
    xs,ys=[],[]
    for x in range(x0,x1,20):
        c=np.where(hl[:,x]>0)[0]; c=c[np.abs(c-approx_y)<12]
        if len(c): xs.append(x); ys.append(c.mean())
    m,b=np.polyfit(xs,ys,1)
    return m,b

def draw_rot(base, text, font, x, baseline_y, slope):
    # render text, rotate to match slope, paste so baseline left sits at (x, baseline_y)
    asc,desc=font.getmetrics(); w=int(font.getlength(text))+6
    pad=20
    layer=Image.new('RGBA',(w+2*pad,asc+desc+2*pad),(0,0,0,0))
    ImageDraw.Draw(layer).text((pad,pad),text,font=font,fill=BLUE+(255,))
    ang=np.degrees(np.arctan(slope))  # positive slope = down to right; PIL rotate is CCW
    rot=layer.rotate(-ang,resample=Image.BICUBIC,expand=True)
    # find where the baseline-left point (pad, pad+asc) moved
    cx,cy=layer.size[0]/2,layer.size[1]/2
    th=np.radians(-ang)
    px,py=pad-cx,pad+asc-cy
    # PIL rotate CCW by ang_pil=-ang; image coords y down: rotation matrix
    nx=px*np.cos(th)+py*np.sin(th); ny=-px*np.sin(th)+py*np.cos(th)
    ncx,ncy=rot.size[0]/2,rot.size[1]/2
    ox=x-(nx+ncx); oy=baseline_y-(ny+ncy)
    base.paste(rot,(int(round(ox)),int(round(oy))),rot)

def wrap(text,font,maxw):
    out,line=[],''
    for wd in text.split():
        t=(line+' '+wd).strip()
        if font.getlength(t)<=maxw: line=t
        else: out.append(line); line=wd
    return out+[line]

p1=Image.open('form-p1.jpg').convert('RGB'); p2=Image.open('form-p2.jpg').convert('RGB')
f26=ImageFont.truetype(F,27); f24=ImageFont.truetype(F,25); f30=ImageFont.truetype(F,30)
X=160
# item 1: above line y1412, below bracket
m,b=line_fit('form-p1.jpg',1412,455,2118)
parts=wrap(A1,f26,1960)
assert len(parts)==2, parts
draw_rot(p1,parts[0],f26,X,m*X+b-7,m)
draw_rot(p1,parts[1],f26,X,1508,m)
# item 3
m,b=line_fit('form-p1.jpg',1818,141,2122)
draw_rot(p1,A3,f26,X,m*X+b-7,m)
# item 4
m,b=line_fit('form-p1.jpg',2020,141,2126)
parts=wrap(A4,f24,1960)
assert len(parts)==2, parts
draw_rot(p1,parts[0],f24,X,m*X+b-6,m)
draw_rot(p1,parts[1],f24,X,2118,m)
# item 7
m,b=line_fit('form-p1.jpg',2631,152,2131)
draw_rot(p1,A7,f26,X,m*X+b-7,m)
# additional, below label
draw_rot(p1,ADD,f30,X,2845,m)
# page 2 continuation
m2,b2=line_fit('form-p2.jpg',163,152,2149)
draw_rot(p2,'(Continued) '+ADD,f30,170,m2*170+b2-8,m2)

# signature and date (Kelly approved typed signature 12/10/2026)
fsig=ImageFont.truetype(F,40)
ms,bs=line_fit('form-p2.jpg',1000,584,1317)
md,bd=line_fit('form-p2.jpg',1012,1432,1920)
xs=600; draw_rot(p2,'/s/ Kelly Ferguson',fsig,xs,ms*xs+bs-8,ms)
xd=1460; draw_rot(p2,'12/10/2026',fsig,xd,md*xd+bd-8,md)
pages=[p1,p2]
pages[0].save('Cyprus-form-5611090709-filled.pdf',save_all=True,append_images=[p2],resolution=260,quality=88)
print('done')
