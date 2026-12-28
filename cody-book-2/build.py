import markdown, re, html, glob
chs=[]
for f in sorted(glob.glob('ch[0-9][0-9].md')):
    s=open(f).read().strip()
    first,rest=s.split('\n',1)
    m=re.match(r'# Chapter (\d+): (.*)',first); n,t=m.group(1),m.group(2)
    rest=re.sub(r'(?m)^---\s*$','<p class="orn">✦ &nbsp;✦&nbsp; ✦</p>',rest)
    body=markdown.markdown(rest)
    chs.append((n,t,body))
toc=''.join(f'<li><a href="#c{n}"><span class="n">{n}</span> {html.escape(t)}</a></li>' for n,t,_ in chs)
chapters=''.join(f'<section class="chapter" id="c{n}"><div class="cnum">Chapter {n}</div><h1>{html.escape(t)}</h1><div class="rule">✦</div><img class="ill" src="art/ch{int(n):02d}.jpg">{b}</section>' for n,t,b in chs)
css=r'''
@page{size:6in 9in;margin:0.8in 0.7in 0.85in 0.8in;
 @bottom-center{content:counter(page);font-family:"Crimson Pro";font-size:10pt;color:#555}
 @top-center{content:string(ctitle, first-except);font-family:"Crimson Pro";font-size:8.5pt;font-style:italic;color:#777}}
@page:left{margin-left:0.7in;margin-right:0.8in}
@page front{@bottom-center{content:none}@top-center{content:none}}
@page cover{margin:0;@bottom-center{content:none}@top-center{content:none}}
@page chap:first{@top-center{content:none}}
html{font-family:"Crimson Pro","EB Garamond",serif;font-size:11.5pt;line-height:1.42;color:#1a1a1a}
.cover{page:cover;width:6in;height:9in;position:relative;background:url(cover-art.jpg) center/cover no-repeat;page-break-after:always}
.cover .t{position:absolute;top:0.35in;left:0;right:0;text-align:center;font-family:"Luckiest Guy";font-size:46pt;line-height:0.95;color:#fff;
 text-shadow:0 0 0 #000;-weasy-text-stroke:0;}
.cover .t span{display:block;color:#ffd23f;text-shadow:3px 3px 0 #1d3557}
.cover .t .a{color:#fff}
.cover .by{position:absolute;bottom:0.35in;left:0;right:0;text-align:center;font-family:"Luckiest Guy";font-size:26pt;color:#fff;text-shadow:2px 2px 0 #1d3557}
.front{page:front;page-break-after:always;text-align:center}
.titlepage h1{font-family:"Luckiest Guy";font-size:38pt;color:#2b7a2b;margin-top:1.8in;font-weight:normal;line-height:1.05}
.titlepage .sub{font-style:italic;font-size:13pt;margin-top:0.2in}
.titlepage .auth{font-size:15pt;margin-top:1.4in;letter-spacing:2px}
.copy{padding-top:5.5in;font-size:9.5pt;color:#444}
.toc h2{font-family:"Luckiest Guy";font-weight:normal;font-size:24pt;color:#2b7a2b;margin:0.2in 0 0.25in}
.toc ul{list-style:none;padding:0;text-align:left;font-size:10.5pt}
.toc li{margin:0 0 4pt}
.toc a{color:#1a1a1a;text-decoration:none}
.toc a::after{content:leader('.') target-counter(attr(href),page)}
.toc .n{display:inline-block;width:0.3in;color:#2b7a2b;font-weight:bold}
.chapter{page:chap;page-break-before:always}

.chapter .cnum{display:block;font-family:"Luckiest Guy";color:#2b7a2b;font-size:13pt;letter-spacing:2px;text-align:center;margin-top:0.9in}
.chapter h1{string-set:ctitle content();font-family:"Luckiest Guy";font-weight:normal;font-size:23pt;text-align:center;margin:4pt 0 2pt;line-height:1.1;color:#1d3557}
.rule{text-align:center;color:#2b7a2b;margin-bottom:0.3in}
p{margin:0;text-indent:1.3em;text-align:justify;hyphens:auto;orphans:2;widows:2}
.rule+p,.orn+p,h1+p{text-indent:0}
.orn{text-align:center;text-indent:0;color:#2b7a2b;margin:10pt 0;font-size:10pt}
ol,ul{margin:6pt 0 6pt 1.2em}
.ill{display:block;width:100%;border-radius:4px;margin:0 0 14pt}
.cover .sub2{font-family:"Luckiest Guy";font-size:24pt;color:#fff;text-shadow:2px 2px 0 #1d3557;margin-top:10pt;line-height:1}
.ded{padding:2.2in 0.3in 0;font-style:italic;font-size:12pt;line-height:1.6}
.ded p{text-indent:0;hyphens:none;font-size:11.5pt;text-align:center;margin:0 0 16pt}
.back{page:cover;page-break-before:always;width:6in;height:9in;background:#a9d8f5;padding:0.55in 0.6in 0;box-sizing:border-box;position:relative}
.back .tag{font-family:"Luckiest Guy";font-size:20pt;color:#1d3557;text-align:center;line-height:1.1;margin-bottom:12pt}
.back .blurb p{text-indent:0;text-align:left;font-size:10.5pt;line-height:1.38;margin:0 0 6pt;hyphens:none}
.back .blurb p:first-child strong{font-family:"Luckiest Guy";font-weight:normal;font-size:14pt;color:#2b7a2b}
.back .spot{position:absolute;bottom:0.35in;left:2.05in;width:1.9in;border-radius:50%}
.back .bby{position:absolute;bottom:0.45in;right:0.5in;font-family:"Luckiest Guy";color:#1d3557;font-size:12pt}
'''
BLURB=markdown.markdown(open('back-blurb.md').read())
doc=f'''<html lang="en"><head><meta charset="utf-8"><title>Blame it on Cody!!!! The Puberty Monster?</title><meta name="author" content="Kelly Ferguson"><meta name="description" content="A novel"><style>{css}</style></head><body>
<div class="cover"><div class="t"><span class="a">Blame it</span><span>on Cody!!!!</span><div class="sub2">The Puberty Monster?</div></div><div class="by">Kelly Ferguson</div></div>
<div class="front titlepage"><h1>Blame it<br>on Cody!!!!</h1><div class="sub">The Puberty Monster?</div><div class="auth">by Kelly Ferguson</div></div>
<div class="front copy"><p style="text-indent:0;text-align:center">Blame it on Cody!!!! The Puberty Monster?</p><p style="text-indent:0;text-align:center">© 2026 Kelly Ferguson. All rights reserved.</p><p style="text-indent:0;text-align:center">This is a work of fiction. Any resemblance to actual monsters, molting or otherwise, is purely coincidental.</p></div>
<div class="front ded"><p>For Alex,<br>who is growing up right in front of me, faster than I'm ready for and exactly on time.</p><p>Every change that's coming is okay: the new voice, the new feelings, the inches, the awkward parts, the parts that make you want to pull your hood up. None of it makes you any less you. You are not the only one, and you never will be.</p><p>Whatever you're wondering about, whatever feels too weird to say, you can always come to me. No question is too embarrassing, and nothing you tell me will ever change how much I love you.</p><p>Love, Mom</p></div>
<div class="front toc"><h2>Contents</h2><ul>{toc}</ul></div>
{chapters}<div class="back"><div class="tag">One kid. One monster. Everything changing at once.</div><div class="blurb">{BLURB}</div><img class="spot" src="art/back-spot.jpg"><div class="bby">Kelly Ferguson</div></div></body></html>'''
open('book.html','w').write(doc)
from weasyprint import HTML
d=HTML('book.html',base_url='.').render(); d.write_pdf('Blame-it-on-Cody-The-Puberty-Monster.pdf'); print(len(d.pages))
