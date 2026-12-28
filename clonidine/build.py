from PIL import Image, ImageDraw, ImageFont
import subprocess, glob, math
W,H=1920,1080; FPS=30
s1=sorted(glob.glob('f1/*.png')); s2=sorted(glob.glob('f2/*.png'))
HOLD=24
seq=[('a',f) for f in s1]+[('b',f) for f in s2]+[('b',s2[-1])]*HOLD
N=len(seq); n1=len(s1)
FB='/usr/share/fonts/truetype/sand-box/google/Baloo 2/Baloo2-VariableFont_wght.ttf'
def font(sz):
    f=ImageFont.truetype(FB,sz)
    try: f.set_variation_by_axes([800])
    except Exception: pass
    return f
def title(scale):
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im); fn=font(int(230*scale))
    d.text((W/2+10,H*0.78+12),'CLONIDINE!',font=fn,fill=(10,30,90,180),anchor='mm',stroke_width=int(14*scale),stroke_fill=(10,30,90,180))
    d.text((W/2,H*0.78),' CLONIDINE! '.strip(),font=fn,fill=(255,214,10),anchor='mm',stroke_width=int(12*scale),stroke_fill=(25,80,200))
    return im
cap=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(cap); fc=font(96)
txt='Clonidine, I choose you!'; w=d.textlength(txt,font=fc)
x0,y0=(W-w)/2-50,820; d.rounded_rectangle((x0,y0,x0+w+100,y0+150),60,fill=(255,255,255,240),outline=(25,80,200),width=8)
d.polygon([(x0+140,y0+148),(x0+200,y0+148),(x0+120,y0+210)],fill=(25,80,200))
d.text((W/2,y0+75),txt,font=fc,fill=(25,40,90),anchor='mm')
white=Image.new('RGBA',(W,H),(255,255,255,255))
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-movflags','+faststart','clonidine-intro.mp4'],stdin=subprocess.PIPE)
tstart=N-int(2.2*FPS)
for i,(sc,fp) in enumerate(seq):
    fr=Image.open(fp).convert('RGBA')
    if sc=='a' and 6<=i<n1-6:
        k=min(1,(i-6)/5); s=1+0.15*max(0,1-(i-6)/5)
        c=cap.resize((int(W*s),int(H*s))); c=c.crop(((c.width-W)//2,(c.height-H)//2,(c.width-W)//2+W,(c.height-H)//2+H))
        c.putalpha(c.getchannel('A').point(lambda v:int(v*k))); fr.alpha_composite(c)
    if i>=tstart:
        u=(i-tstart)/8; s=0.3+0.85*min(1,u) if u<1 else 1+0.15*math.exp(-(u-1)*1.5)*math.cos((u-1)*4)
        fr.alpha_composite(title(s))
    fl=0
    for c0 in (0,int(1.2*FPS),n1,tstart): 
        if 0<=i-c0<6: fl=max(fl,1-(i-c0)/6)
    if fl>0: fr=Image.blend(fr,white,fl*0.9)
    rgb=fr.convert('RGB'); p.stdin.write(rgb.tobytes())
    if i==int(n1*0.55): rgb.save('frame-scene1.png')
    if i==n1+30: rgb.save('frame-scene2.png')
    if i==N-6: rgb.save('frame.png')
p.stdin.close(); p.wait()
