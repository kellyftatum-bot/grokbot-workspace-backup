from PIL import Image, ImageFilter, ImageDraw
import markdown
from weasyprint import HTML
import subprocess,re
PAGES=int(re.search(r"Pages:\s+(\d+)",subprocess.run(["pdfinfo","kdp/Blame-it-on-Cody-Cody-Meets-Patricia-Interior-6x9.pdf"],capture_output=True,text=True).stdout).group(1))
B=0.125; TW,TH=6,9.25-0.25
im=Image.open('cover-art.jpg').convert('RGB')
H=round(9.25*300); W=round(6.125*300)
s=im.resize((round(im.width*H/im.height),H),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,60,2))
l=(s.width-W)//2; s.crop((l,0,l+W,H)).save('kdp/front-art-300.jpg',quality=93)
# front-only 6x9 (no bleed)
f=s.crop((l+round(.125*300),round(.125*300),l+W,H-round(.125*300))); f.save('kdp/front-art-6x9.jpg',quality=93)
sp=Image.open('art/back-spot.jpg').convert('RGB').resize((600,600),Image.LANCZOS); sp.save('kdp/spot-300.jpg',quality=93)
BLURB=markdown.markdown(open('back-blurb.md').read())
FONT='''.t{position:absolute;text-align:center;font-family:"Luckiest Guy";font-size:46pt;line-height:0.95;color:#fff}
.t span{display:block;color:#ffd23f;text-shadow:3px 3px 0 #1d3557}.t .a{color:#fff}
.sub2{font-family:"Luckiest Guy";font-size:24pt;color:#fff;text-shadow:2px 2px 0 #1d3557;margin-top:10pt;line-height:1}
.by{position:absolute;text-align:center;font-family:"Luckiest Guy";font-size:26pt;color:#fff;text-shadow:2px 2px 0 #1d3557}'''
TITLE='<span class="a">Blame it</span><span>on Cody!!!!</span><div class="sub2">Cody Meets Patricia</div>'
def wrap(name,mult):
    spine=round(PAGES*mult,6); PW=B+6+spine+6+B; fx=B+6+spine
    html=f'''<html><head><style>@page{{size:{PW}in 9.25in;margin:0}}
html,body{{margin:0}} body{{width:{PW}in;height:9.25in;position:relative;background:#a9d8f5;font-family:"Crimson Pro"}}
.front{{position:absolute;left:{fx}in;top:0;width:{6+B}in;height:9.25in}}
{FONT}
.t{{top:{0.35+B}in;left:0;width:6in}} .by{{bottom:{0.35+B}in;left:0;width:6in}}
.back{{position:absolute;left:{B+0.55}in;top:{B+0.5}in;width:{6-1.1}in}}
.tag{{font-family:"Luckiest Guy";font-size:20pt;color:#1d3557;text-align:center;line-height:1.1;margin-bottom:12pt}}
.blurb p{{text-align:left;font-size:10.5pt;line-height:1.38;margin:0 0 6pt;hyphens:none}}
.blurb p:first-child strong{{font-family:"Luckiest Guy";font-weight:normal;font-size:14pt;color:#2b7a2b}}
.spot{{position:absolute;left:{B+0.5}in;bottom:{B+0.3}in;width:1.8in;border-radius:50%}}
.bby{{position:absolute;left:{B+2.3}in;bottom:{B+0.6}in;font-family:"Luckiest Guy";color:#1d3557;font-size:12pt}}
.spine{{position:absolute;left:{B+6+spine/2}in;top:{9.25/2}in;width:8in;margin-left:-4in;margin-top:-0.13in;height:0.26in;transform:rotate(90deg);text-align:center;font-family:"Luckiest Guy";font-size:13pt;line-height:0.26in;color:#1d3557;white-space:nowrap}}
.bc{{position:absolute;left:{B+6-0.25-2}in;top:{9.25-B-0.25-1.2}in;width:2in;height:1.2in;background:#fff}}
.spine b{{font-weight:normal;color:#2b7a2b}}
</style></head><body>
<div class="back"><div class="tag">One kid. Two monsters. One mom who forgot how to play.</div><div class="blurb">{BLURB}</div></div>
<img class="spot" src="kdp/spot-300.jpg"><div class="bby">Kelly Ferguson</div>
<div class="bc"></div><div class="spine">Blame it on Cody!!!! &#160;<b>Cody Meets Patricia</b> &#160;·&#160; Kelly Ferguson</div>
<div class="front"><img src="kdp/front-art-300.jpg" style="position:absolute;left:0;top:0;width:{6+B}in;height:9.25in"><div class="t">{TITLE}</div><div class="by">Kelly Ferguson</div></div>
</body></html>'''
    HTML(string=html,base_url='.').write_pdf(f'kdp/{name}.pdf')
    return spine,PW
for n,m in [('Cover-FullWrap-BW-WhitePaper',0.002252),('Cover-FullWrap-Color-Premium',0.002347)]:
    print(n,*wrap(n,m))
html=f'''<html><head><style>@page{{size:6in 9in;margin:0}}body{{margin:0;width:6in;height:9in;position:relative}}{FONT}
.t{{top:0.35in;left:0;width:6in}}.by{{bottom:0.35in;left:0;width:6in}}</style></head><body><img src="kdp/front-art-6x9.jpg" style="position:absolute;left:0;top:0;width:6in;height:9in"><div class="t">{TITLE}</div><div class="by">Kelly Ferguson</div></body></html>'''
HTML(string=html,base_url='.').write_pdf('kdp/Front-Cover-6x9.pdf')
