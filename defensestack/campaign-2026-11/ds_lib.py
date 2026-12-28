from PIL import Image,ImageDraw,ImageFont
import numpy as np
FP="/usr/share/fonts/truetype/sand-box/google/Inter/Inter-VariableFont_opsz,wght.ttf"
def f(sz,w):
    ft=ImageFont.truetype(FP,sz)
    try: ft.set_variation_by_axes([min(32,max(14,sz)),w])
    except Exception: pass
    return ft
BG=(31,31,31);RED=(214,40,40);RED2=(193,18,31);RL=(255,77,77);WH=(255,255,255);MU=(91,101,115);CARD=(244,244,244);DK=(30,30,30);LN=(214,214,214);SOFT=(170,176,186)
logo=Image.open('/workspace/brands/defensestack/stripe-logo.png').convert('RGB')
a=np.array(logo).astype(int);m=(np.abs(a-a[2,2]).sum(2)<18);a[m]=BG;logo=Image.fromarray(a.astype(np.uint8))
def wrap(d,t,ft,w):
    o=[];c=""
    for x in t.split():
        tr=(c+" "+x).strip()
        if d.textlength(tr,font=ft)<=w: c=tr
        else: o.append(c);c=x
    return o+[c]
def header(im,d,W,M,y0,lw=360,badge="FROM PUBLIC RECORDS"):
    lg=logo.resize((lw,int(lw*0.3)),Image.LANCZOS);im.paste(lg,(M-22,y0))
    tf=f(24,800);t=badge;tw=d.textlength(t,font=tf)+36;th=tf.size+22
    tx=W-M-tw;ty=y0+lg.size[1]//2-th//2
    d.rounded_rectangle((tx,ty,tx+tw,ty+th),8,outline=RED,width=3);d.text((tx+tw/2,ty+th/2),t,font=tf,fill=WH,anchor='mm')
    return y0+lg.size[1]
def headline(d,M,W,y,lines,mx=80):
    hs=mx
    while max(d.textlength(l,font=f(hs,850)) for l in lines)>W-2*M-30: hs-=2
    hf=f(hs,850);hy=y
    for l in lines: d.text((M+30,y),l,font=hf,fill=WH);y+=int(hf.size*1.1)
    d.rectangle((M,hy+6,M+10,y-12),fill=RED);return y
def card(d,M,W,y,rows,big=74,pad=26):
    # rows: (label,num,unit,sub)
    lf=f(28,750);nf=f(big,850);sf=f(28,500)
    hs=[]
    for lab,num,u,sub in rows:
        sl=wrap(d,sub,sf,W-2*M-64) if sub else []
        hs.append(pad*2+lf.size+8+nf.size+(10+len(sl)*int(sf.size*1.3) if sl else 0))
    d.rounded_rectangle((M,y,W-M,y+sum(hs)),12,fill=CARD);yy=y
    for i,((lab,num,u,sub),h) in enumerate(zip(rows,hs)):
        if i: d.line((M+30,yy,W-M-30,yy),fill=LN,width=2)
        t=yy+pad;d.text((M+32,t),lab,font=lf,fill=MU);t+=lf.size+8
        n=nf
        while M+32+d.textlength(num,font=n)+(d.textlength(u,font=f(int(n.size*.42),800))+12 if u else 0)>W-M-24: n=f(n.size-2,850)
        d.text((M+32,t+(nf.size-n.size)),num,font=n,fill=RED2);x=M+32+d.textlength(num,font=n)
        if u: uf=f(int(n.size*0.42),800);d.text((x+8,t+nf.size-uf.size-int(n.size*.08)),u,font=uf,fill=MU)
        t+=nf.size
        if sub:
            t+=10
            for l in wrap(d,sub,sf,W-2*M-64): d.text((M+32,t),l,font=sf,fill=DK);t+=int(sf.size*1.3)
        yy+=h
    return yy
def para(d,M,W,y,text,sz=34,w=600,fill=WH,gap=1.3):
    ft=f(sz,w)
    for l in wrap(d,text,ft,W-2*M): d.text((M,y),l,font=ft,fill=fill);y+=int(sz*gap)
    return y
def bullets(d,M,W,y,items,sz=34):
    ft=f(sz,600);bf=f(sz,850)
    for head,body in items:
        d.rectangle((M,y+8,M+10,y+sz+2),fill=RED)
        d.text((M+30,y),head,font=bf,fill=WH);y+=int(sz*1.3)
        for l in wrap(d,body,f(sz-4,500),W-2*M-30): d.text((M+30,y),l,font=f(sz-4,500),fill=SOFT);y+=int((sz-4)*1.35)
        y+=int(sz*0.7)
    return y
def footer(d,M,W,H,src,num=None,url="DEFENSESTACKHQ.COM/COUNTY-PRICES"):
    sf=f(24,500);sl=wrap(d,"Source: "+src,sf,W-2*M)
    fy=H-100;y=fy-18-len(sl)*32
    for l in sl: d.text((M,y),l,font=sf,fill=SOFT);y+=32
    d.rectangle((M,fy,W-M,fy+4),fill=RED)
    d.text((M,fy+24),url,font=f(34,850),fill=WH)
    if num: d.text((W-M,fy+24),num,font=f(30,700),fill=SOFT,anchor='ra')
    return fy-18-len(sl)*32
icon=Image.open('/workspace/brands/defensestack/stripe-icon.png').convert('RGB')
def ph(d,box,label):  # placeholder box: dashed red outline + label
    x0,y0,x1,y1=box
    for x in range(int(x0),int(x1),24): d.line((x,y0,min(x+12,x1),y0),fill=RL,width=3);d.line((x,y1,min(x+12,x1),y1),fill=RL,width=3)
    for y in range(int(y0),int(y1),24): d.line((x0,y,x0,min(y+12,y1)),fill=RL,width=3);d.line((x1,y,x1,min(y+12,y1)),fill=RL,width=3)
    ft=f(26,800);lines=wrap(d,label,ft,x1-x0-40);ty=(y0+y1)/2-len(lines)*17
    for l in lines: d.text(((x0+x1)/2,ty),l,font=ft,fill=RL,anchor='ma');ty+=34
def save(im,out):
    im.save(out);W,H=im.size;im.resize((360,int(360*H/W)),Image.LANCZOS).save('phone_'+out)
