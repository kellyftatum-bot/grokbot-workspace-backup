import subprocess, json, os
from PIL import Image, ImageDraw, ImageFont
C="/workspace/patchwork/ads/clips/"; O="overlays/"
BR="/usr/share/fonts/truetype/sand-box/google/Bricolage Grotesque/BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf"
OU="/usr/share/fonts/truetype/sand-box/google/Outfit/Outfit-VariableFont_wght.ttf"
PUR=(108,43,217);LIME=(142,224,74);PAPER=(246,241,232);INK=(26,18,36)
def font(p,s,w):
    f=ImageFont.truetype(p,s)
    try: f.set_variation_by_axes([96,w,100] if p==BR else [w])
    except Exception as e: print(e)
    return f
def pill(d,xy,text,f,bg,fg,pad=(34,18),anchor="l"):
    x,y=xy; b=d.textbbox((0,0),text,font=f); w=b[2]-b[0]; h=b[3]-b[1]
    if anchor=="c": x=x-(w+2*pad[0])//2
    d.rounded_rectangle([x,y,x+w+2*pad[0],y+h+2*pad[1]],radius=(h+2*pad[1])//2,fill=bg)
    d.text((x+pad[0]-b[0],y+pad[1]-b[1]),text,font=f,fill=fg)
def wrap(d,text,f,maxw):
    out=[];cur=""
    for wd in text.split():
        t=(cur+" "+wd).strip()
        if d.textlength(t,font=f)>maxw and cur: out.append(cur);cur=wd
        else: cur=t
    out.append(cur);return out
# Dramatization label (whole duration). Top-left, inside IG/TikTok safe zone.
im=Image.new("RGBA",(1080,1920));d=ImageDraw.Draw(im)
pill(d,(60,250),"Dramatization.",font(OU,34,500),INK+(200,),PAPER)
im.save(O+"label.png")
def title(n,line):
    im=Image.new("RGBA",(1080,1920));d=ImageDraw.Draw(im)
    pill(d,(60,330),f"Made Here · Ep {n}",font(BR,44,720),LIME+(255,),INK)
    f=font(BR,68,720); lines=wrap(d,line,f,900); y=1320
    for l in lines:
        pill(d,(540,y),l,f,PURPLE_A,PAPER,pad=(36,20),anchor="c"); y+=118
    im.save(O+f"ep{n}_text.png")
PURPLE_A=PUR+(235,)
def endcard(n):
    p=f"endcards/ep{n}_end.png"
    if os.path.exists(p) and not p.endswith("_auto.png"): pass
    im=Image.new("RGB",(1080,1920),PUR);d=ImageDraw.Draw(im)
    d.ellipse([700,-200,1380,480],fill=LIME); d.ellipse([-260,1500,300,2060],fill=LIME)
    logo=Image.open("/workspace/patchwork/logo/patchwork-logo.png").convert("RGBA")
    lw=560; logo=logo.resize((lw,int(logo.height*lw/logo.width)),Image.LANCZOS)
    # paper card behind logo for clear space
    d.rounded_rectangle([200,560,880,560+logo.height+80],radius=24,fill=PAPER)
    im.paste(logo,(260,600),logo)
    f=font(BR,92,720); y=560+logo.height+170
    for l in wrap(d,"Your work deserves to be seen.",f,900):
        w=d.textlength(l,font=f); d.text(((1080-w)/2,y),l,font=f,fill=PAPER); y+=112
    pill(d,(540,y+60),"patchwork.grok.me",font(OU,52,600),LIME,INK,anchor="c")
    im.save(f"endcards/ep{n}_end_auto.png")
EP={
1:("Kneaded by hand, before the doors open.",[("dough_7964583.mp4",1.0,11.5)]),
2:("Tightened by hand. Made with care.",[("plumbing_7584762.mp4",2.0,11.5)]),
3:("Shaped one slow pass at a time.",[("planing_5967506.mp4",1.0,11.5)]),
4:("Small leaks. Steady hands.",[("water_32711364.mp4",1.5,4.0),("plumbing_7584762.mp4",12.0,7.5)]),
5:("Made here, by hand. Shop small this Saturday.",[("dough_7964583.mp4",5.0,2.8),("planing_5967506.mp4",8.0,2.8,"crop=821:1460:1240:700,"),("plumbing_7584762.mp4",8.0,2.8),("handshake_6194875.mp4",1.5,3.1)]),
}
END=3.5
def hasaudio(f):
    r=subprocess.run(["ffprobe","-v","error","-select_streams","a","-show_entries","stream=index","-of","csv=p=0",C+f],capture_output=True,text=True).stdout.strip()
    return bool(r)
for n,(line,segs) in EP.items():
    title(n,line); endcard(n)
    ec=f"endcards/ep{n}_end.png" if os.path.exists(f"endcards/ep{n}_end.png") else f"endcards/ep{n}_end_auto.png"
    args=["ffmpeg","-y","-v","error"]; fc=[]; k=0
    for seg in segs:
        f,ss,du=seg[:3]; pre=seg[3] if len(seg)>3 else ""
        args+=["-ss",str(ss),"-t",str(du),"-i",C+f]
        fc.append(f"[{k}:v]{pre}scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1,format=yuv420p[v{k}]")
        if hasaudio(f): fc.append(f"[{k}:a]aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=0.2,afade=t=out:st={du-0.3}:d=0.3[a{k}]")
        else: fc.append(f"anullsrc=r=48000:cl=stereo,atrim=0:{du}[a{k}]")
        k+=1
    clipdur=sum(s[2] for s in segs)
    args+=["-loop","1","-t",str(END),"-i",ec]; e=k; k+=1
    fc.append(f"[{e}:v]scale=1080:1920,fps=30,setsar=1,format=yuv420p,fade=t=in:d=0.4[v{e}]")
    fc.append(f"anullsrc=r=48000:cl=stereo,atrim=0:{END}[a{e}]")
    args+=["-loop","1","-i",O+f"ep{n}_text.png","-loop","1","-i",O+"label.png"]; t=k; l=k+1
    fc.append("".join(f"[v{i}][a{i}]" for i in range(k))+f"concat=n={k}:v=1:a=1[cv][ca]")
    fc.append(f"[cv][{t}:v]overlay=0:0:enable='between(t,0.3,{clipdur})'[o1]")
    fc.append(f"[o1][{l}:v]overlay=0:0,trim=0:15,setpts=PTS-STARTPTS[vout]")
    fc.append("[ca]atrim=0:15[aout]")
    out=f"made-here-ep{n}.mp4"
    args+=["-filter_complex",";".join(fc),"-map","[vout]","-map","[aout]","-c:v","libx264","-crf","20","-preset","medium","-pix_fmt","yuv420p","-c:a","aac","-b:a","128k","-t","15","-movflags","+faststart",out]
    subprocess.run(args,check=True); print("built",out)
