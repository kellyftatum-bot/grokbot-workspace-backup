import markdown, re, html, glob, zipfile, io, uuid, datetime
from PIL import Image
T="Blame it on Cody!!!! The Puberty Monster?"; A="Kelly Ferguson"
chs=[]
for f in sorted(glob.glob('ch[0-9][0-9].md')):
    s=open(f).read().strip(); first,rest=s.split('\n',1)
    n,t=re.match(r'# Chapter (\d+): (.*)',first).groups()
    chs.append((int(n),t,rest))
def jpg(path,w):
    im=Image.open(path).convert('RGB')
    if im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    b=io.BytesIO(); im.save(b,'JPEG',quality=82,optimize=True,progressive=True); return b.getvalue()
def xhtml(title,body,cls=''):
    return f'''<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="en" xml:lang="en"><head><meta charset="utf-8"/><title>{html.escape(title)}</title><link rel="stylesheet" type="text/css" href="style.css"/></head><body class="{cls}">{body}</body></html>'''
css='''body{font-family:serif;line-height:1.4}
p{margin:0;text-indent:1.3em;text-align:justify}
h1{text-align:center;font-size:1.6em;margin:0.3em 0 0.2em;page-break-before:always}
.cnum{text-align:center;text-indent:0;color:#2b7a2b;font-weight:bold;letter-spacing:0.1em;margin-top:2em}
.rule,.orn{text-align:center;text-indent:0;color:#2b7a2b;margin:0.8em 0}
.ill{text-align:center;text-indent:0;margin:0 0 1em}
.ill img{width:100%;max-width:100%;height:auto}
.rule+p,.orn+p,.ill+p,.noind{text-indent:0}
.center{text-align:center;text-indent:0}
.ded p{text-align:center;text-indent:0;font-style:italic;margin:0 0 1em}
.ded{margin-top:3em}
.title h1{font-size:2.2em;color:#2b7a2b;margin-top:3em;page-break-before:auto}
.sub{font-style:italic}
nav ol{list-style:none;padding-left:0}'''
files=[]  # (id,href,data,mt,props)
files.append(('css','style.css',css.encode(),'text/css',None))
files.append(('cover-img','images/cover.jpg',jpg('jpeg/Front-Cover-Puberty-Monster.jpg',1600),'image/jpeg','cover-image'))
files.append(('title','title.xhtml',xhtml(T,f'<div class="title"><h1 class="center">Blame it on Cody!!!!</h1><p class="center sub">The Puberty Monster?</p><p class="center" style="margin-top:3em">by {A}</p></div>').encode(),'application/xhtml+xml',None))
files.append(('copy','copyright.xhtml',xhtml('Copyright',f'<div style="margin-top:4em"><p class="center">{html.escape(T)}</p><p class="center">© 2026 {A}. All rights reserved.</p><p class="center">This is a work of fiction. Any resemblance to actual monsters, molting or otherwise, is purely coincidental.</p></div>').encode(),'application/xhtml+xml',None))
files.append(('ded','dedication.xhtml',xhtml('Dedication','<div class="ded"><p>For Alex,<br/>who is growing up right in front of me, faster than I’m ready for and exactly on time.</p><p>Every change that’s coming is okay: the new voice, the new feelings, the inches, the awkward parts, the parts that make you want to pull your hood up. None of it makes you any less you. You are not the only one, and you never will be.</p><p>Whatever you’re wondering about, whatever feels too weird to say, you can always come to me. No question is too embarrassing, and nothing you tell me will ever change how much I love you.</p><p>Love, Mom</p></div>').encode(),'application/xhtml+xml',None))
navli=''.join(f'<li><a href="ch{n:02d}.xhtml">Chapter {n}: {html.escape(t)}</a></li>' for n,t,_ in chs)
files.append(('nav','nav.xhtml',xhtml('Contents',f'<nav epub:type="toc" id="toc"><h1 class="center" style="page-break-before:auto">Contents</h1><ol><li><a href="dedication.xhtml">Dedication</a></li>{navli}</ol></nav><nav epub:type="landmarks" hidden="hidden"><ol><li><a epub:type="toc" href="nav.xhtml">Contents</a></li><li><a epub:type="bodymatter" href="ch01.xhtml">Start</a></li></ol></nav>').encode(),'application/xhtml+xml','nav'))
for n,t,rest in chs:
    rest=re.sub(r'(?m)^---\s*$','<p class="orn">✦ ✦ ✦</p>',rest)
    b=markdown.markdown(rest).replace('<br>','<br/>').replace('<hr>','<hr/>')
    files.append((f'img{n:02d}',f'images/ch{n:02d}.jpg',jpg(f'art/ch{n:02d}.jpg',1600),'image/jpeg',None))
    body=f'<section epub:type="chapter"><p class="cnum">CHAPTER {n}</p><h1 style="page-break-before:auto">{html.escape(t)}</h1><p class="rule">✦</p><div class="ill"><img src="images/ch{n:02d}.jpg" alt="Illustration for Chapter {n}"/></div>{b}</section>'
    files.append((f'ch{n:02d}',f'ch{n:02d}.xhtml',xhtml(f'Chapter {n}: {t}',body).encode(),'application/xhtml+xml',None))
uid='urn:uuid:'+str(uuid.uuid5(uuid.NAMESPACE_URL,'blame-it-on-cody-puberty-monster-kelly-ferguson'))
mod=datetime.datetime.utcnow().strftime('%Y-%m-%dT%H:%M:%SZ')
pts=[('Dedication','dedication.xhtml')]+[(f'Chapter {n}: {t}',f'ch{n:02d}.xhtml') for n,t,_ in chs]
UID='urn:uuid:'+str(uuid.uuid5(uuid.NAMESPACE_URL,'blame-it-on-cody-puberty-monster-kelly-ferguson'))
ncx='<?xml version="1.0" encoding="utf-8"?><ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="'+UID+'"/><meta name="dtb:depth" content="1"/><meta name="dtb:totalPageCount" content="0"/><meta name="dtb:maxPageNumber" content="0"/></head><docTitle><text>'+html.escape(T)+'</text></docTitle><navMap>'+''.join(f'<navPoint id="np{i}" playOrder="{i}"><navLabel><text>{html.escape(l)}</text></navLabel><content src="{h}"/></navPoint>' for i,(l,h) in enumerate(pts,1))+'</navMap></ncx>'
files.append(('ncx','toc.ncx',ncx.encode(),'application/x-dtbncx+xml',None))
man=''.join(f'<item id="{i}" href="{h}" media-type="{m}"{" properties=%s"%chr(34)+p+chr(34) if p else ""}/>' for i,h,_,m,p in files)
spine_ids=['title','copy','ded','nav']+[f'ch{n:02d}' for n,_,_ in chs]
spine=''.join(f'<itemref idref="{i}"/>' for i in spine_ids)
opf=f'''<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid" xml:lang="en"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="bookid">{uid}</dc:identifier><dc:title>{html.escape(T)}</dc:title><dc:creator id="au">{A}</dc:creator><meta refines="#au" property="role" scheme="marc:relators">aut</meta><dc:language>en</dc:language><dc:rights>© 2026 {A}. All rights reserved.</dc:rights><meta property="dcterms:modified">{mod}</meta><meta name="cover" content="cover-img"/></metadata><manifest>{man}</manifest><spine toc="ncx">{spine}</spine></package>'''
z=zipfile.ZipFile('kdp/Blame-it-on-Cody-Puberty-Monster.epub','w')
z.writestr(zipfile.ZipInfo('mimetype'),'application/epub+zip',compress_type=zipfile.ZIP_STORED)
z.writestr('META-INF/container.xml','<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>',compress_type=zipfile.ZIP_DEFLATED)
z.writestr('OEBPS/content.opf',opf,compress_type=zipfile.ZIP_DEFLATED)
for i,h,d,m,p in files: z.writestr('OEBPS/'+h,d,compress_type=zipfile.ZIP_DEFLATED)
z.close()
# DOCX
from docx import Document
from docx.shared import Inches, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
doc=Document(); doc.core_properties.title=T; doc.core_properties.author=A
st=doc.styles['Normal']; st.font.name='Georgia'; st.font.size=Pt(11.5)
sec=doc.sections[0]; sec.page_width=Inches(6); sec.page_height=Inches(9)
for a in ('left_margin','right_margin'): setattr(sec,a,Inches(0.7))
sec.top_margin=sec.bottom_margin=Inches(0.75)
def c(text,italic=False,size=None,bold=False):
    p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; r=p.add_run(text); r.italic=italic; r.bold=bold
    if size: r.font.size=Pt(size)
    return p
c('Blame it on Cody!!!!',size=30,bold=True).paragraph_format.space_before=Pt(120)
c('The Puberty Monster?',italic=True,size=14); c('by Kelly Ferguson',size=14).paragraph_format.space_before=Pt(80)
doc.add_page_break()
c(T).paragraph_format.space_before=Pt(300); c('© 2026 Kelly Ferguson. All rights reserved.'); c('This is a work of fiction. Any resemblance to actual monsters, molting or otherwise, is purely coincidental.')
doc.add_page_break()
first=True
for txt in ["For Alex,\nwho is growing up right in front of me, faster than I'm ready for and exactly on time.", "Every change that's coming is okay: the new voice, the new feelings, the inches, the awkward parts, the parts that make you want to pull your hood up. None of it makes you any less you. You are not the only one, and you never will be.", "Whatever you're wondering about, whatever feels too weird to say, you can always come to me. No question is too embarrassing, and nothing you tell me will ever change how much I love you.", 'Love, Mom']:
    p=c(txt,italic=True)
    if first: p.paragraph_format.space_before=Pt(140); first=False
def runs(p,s):
    for part in re.split(r'(\*\*[^*]+\*\*|\*[^*]+\*)',s):
        if not part: continue
        if part.startswith('**'): p.add_run(part[2:-2]).bold=True
        elif part.startswith('*'): p.add_run(part[1:-1]).italic=True
        else: p.add_run(part)
for n,t,rest in chs:
    h=doc.add_heading(f'Chapter {n}: {t}',level=1); h.alignment=WD_ALIGN_PARAGRAPH.CENTER
    h.paragraph_format.page_break_before=True
    p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.add_run().add_picture(f'art/ch{n:02d}.jpg',width=Inches(4.6))
    for para in re.split(r'\n\s*\n',rest.strip()):
        para=para.strip()
        if re.fullmatch(r'-{3,}',para): c('✦ ✦ ✦'); continue
        p=doc.add_paragraph(); p.paragraph_format.first_line_indent=Inches(0.25); p.paragraph_format.space_after=Pt(0)
        runs(p,' '.join(para.split('\n')))
doc.save('kdp/Blame-it-on-Cody-Puberty-Monster.docx')
