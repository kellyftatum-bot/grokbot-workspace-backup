from PIL import Image, ImageFilter, ImageDraw
import markdown, subprocess
from weasyprint import HTML
W,H=14.205,10.417; M=0.7085; SP=round(W-12-2*M,4); HG=0.4; S=0.125
bx=M; sx=M+6; fx=sx+SP
im=Image.open('cover-art.jpg').convert('RGB')
fw=W-fx; ph=round(H*300); pw=round(fw*300)
s=im.resize((round(im.width*ph/im.height),ph),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.4,60,2))
l=(s.width-pw)//2; s.crop((l,0,l+pw,ph)).save('kdp/hc-front-art.jpg',quality=93)
Image.open('art/back-spot.jpg').convert('RGB').resize((660,660),Image.LANCZOS).save('kdp/hc-spot.jpg',quality=93)
BLURB=markdown.markdown(open('back-blurb.md').read())
html=f'''<html><head><style>@page{{size:{W}in {H}in;margin:0}}html,body{{margin:0}}
body{{width:{W}in;height:{H}in;position:relative;background:#a9d8f5;font-family:"Crimson Pro";overflow:hidden}}
.fa{{position:absolute;left:{fx}in;top:0;width:{fw}in;height:{H}in}}
.t{{position:absolute;left:{fx+HG+S}in;width:{6-HG-2*S}in;top:{M+0.45}in;text-align:center;font-family:"Luckiest Guy";font-size:46pt;line-height:0.95;color:#fff}}
.t span{{display:block;color:#ffd23f;text-shadow:3px 3px 0 #1d3557}}.t .a{{color:#fff}}
.sub2{{font-size:27pt;color:#fff;text-shadow:2px 2px 0 #1d3557;margin-top:11pt;line-height:1}}
.by{{position:absolute;left:{fx+HG+S}in;width:{6-HG-2*S}in;bottom:{M+0.45}in;text-align:center;font-family:"Luckiest Guy";font-size:29pt;color:#fff;text-shadow:2px 2px 0 #1d3557}}
.back{{position:absolute;left:{bx+0.55}in;top:{M+0.55}in;width:{6-HG-0.55-0.45}in}}
.tag{{font-family:"Luckiest Guy";font-size:22pt;color:#1d3557;text-align:center;line-height:1.1;margin-bottom:14pt}}
.blurb p{{text-align:left;font-size:11pt;line-height:1.38;margin:0 0 7pt;hyphens:none}}
.blurb p:first-child strong{{font-family:"Luckiest Guy";font-weight:normal;font-size:16pt;color:#2b7a2b}}
.spot{{position:absolute;left:{bx+0.45}in;bottom:{M+0.35}in;width:2.1in;border-radius:50%}}
.bby{{position:absolute;left:{bx+0.45}in;width:2.1in;text-align:center;bottom:{M+0.35+2.2}in;font-family:"Luckiest Guy";color:#1d3557;font-size:14pt}}
.spine{{position:absolute;left:{sx+SP/2}in;top:{H/2}in;width:9in;margin-left:-4.5in;margin-top:-0.22in;height:0.44in;transform:rotate(90deg);text-align:center;font-family:"Luckiest Guy";font-size:21pt;line-height:0.44in;color:#1d3557;white-space:nowrap}}
.bc{{position:absolute;left:{sx-HG-0.25-2}in;top:{H-M-0.76-1.2}in;width:2in;height:1.2in;background:#fff}}
.spine b{{font-weight:normal;color:#2b7a2b}}
</style></head><body>
<img class="fa" src="kdp/hc-front-art.jpg">
<div class="back"><div class="tag">One kid. Two monsters. One mom who forgot how to play.</div><div class="blurb">{BLURB}</div></div>
<img class="spot" src="kdp/hc-spot.jpg"><div class="bby">Kelly Ferguson</div>
<div class="bc"></div><div class="spine">Blame it on Cody!!!! &#160;<b>Cody Meets Patricia</b> &#160;·&#160; Kelly Ferguson</div>
<div class="t"><span class="a">Blame it</span><span>on Cody!!!!</span><div class="sub2">Cody Meets Patricia</div></div><div class="by">Kelly Ferguson</div>
</body></html>'''
out='kdp/Cover-Hardcover-6x9-14.205x10.417.pdf'
HTML(string=html,base_url='.').write_pdf(out)
n='Cover-Hardcover-6x9'
D=50; subprocess.run(['pdftoppm','-r',str(D),'-png','-singlefile',out,f'kdp/preview/{n}'])
g=Image.open(f'kdp/preview/{n}.png').convert('RGB'); d=ImageDraw.Draw(g); P=lambda v:round(v*D)
R=lambda a,b,c,e,col,w=2:d.rectangle([P(a),P(b),P(c),P(e)],outline=col,width=w)
R(M,M,W-M,H-M,'red')                      # trim / board edge (wrap outside)
R(M-0.51+0.0,M-0.51,W-M+0.51,H-M+0.51,'gray',1) if False else None
R(sx,0,fx,H,'blue'); R(sx+.0625,M,fx-.0625,H-M,'cyan',1)
R(sx-HG,M,sx,H-M,'purple',1); R(fx,M,fx+HG,H-M,'purple',1)   # hinges
R(M+S,M+S,sx-HG,H-M-S,'orange',1); R(fx+HG,M+S,W-M-S,H-M-S,'orange',1)  # safe
R(sx-HG-0.25-2,H-M-0.76-1.2,sx-HG-0.25,H-M-0.76,'magenta')
g.save(f'kdp/preview/{n}-guides.png'); print(SP)
