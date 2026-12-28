PAIRS={};CUR=[None]
#!/usr/bin/env python3
"""Build patched PatchWork preview from the Dec 4 live mirror in ../site into ../preview-site.
Pristine live copy stays in ../site. Every replacement must match exactly once (or the stated count)."""
import os, re, shutil, json, html
ROOT='/tmp/pwgen-root'
SRC='/workspace/patchwork-preview-dec4/site'; OUT=os.path.join(ROOT,'preview-site')
if os.path.exists(OUT): shutil.rmtree(OUT)
shutil.copytree(SRC,OUT)
log=[]
import re as _re
# Dec 4 2:47 PM MT (Jared): phone number not confirmed -> NO Call/Text buttons, no number anywhere.
PHONE_LABELS=_re.compile(r'(shell header|shell footer|routes hero| header$| footer$| hero$)')
def rep(s,old,new,count=1,label=''):
    n=s.count(old)
    if False and PHONE_LABELS.search(label):  # re-enabled with confirmed number
        if n!=count: raise SystemExit(f'[{label}] expected {count} match(es), found {n}')
        log.append(f'{label}: SKIPPED (phone removed)'); return s
    if n!=count: raise SystemExit(f'[{label}] expected {count} match(es), found {n}: {old[:90]!r}')
    log.append(f'{label}: {n}x'); PAIRS.setdefault(CUR[0],[]).append({'label':label,'old':old,'new':new,'count':count}); return s.replace(old,new)
def rw(path,fn):
    CUR[0]=path
    p=os.path.join(OUT,path); s=open(p,encoding='utf-8').read(); s2=fn(s); open(p,'w',encoding='utf-8').write(s2)

TEL='tel:+13854191332'; SMS='sms:+13854191332'; NUM='(385) 419-1332'  # Kelly confirmed Dec 4 2:49 PM MT
PILL='inline-flex min-h-11 items-center rounded-full border border-line bg-card px-3 text-sm font-semibold'
START='inline-flex min-h-11 items-center rounded-full bg-purple px-4 text-sm font-semibold text-paper'
SEC='inline-flex min-h-12 items-center justify-center rounded-full border border-line bg-card px-6 font-semibold'
INPUT='mt-1 mb-4 w-full rounded-xl border border-line bg-paper px-3 py-3 outline-none focus:border-purple'
TITLES={'/plumbers':("PatchWork for plumbers | Websites that pick up when you can't","Websites for plumbers | PatchWork"),
 '/electricians':("PatchWork for electricians | Websites that pick up when you can't","Websites for electricians | PatchWork"),
 '/landscapers':("PatchWork for landscapers | Websites that pick up when you can't","Websites for landscapers | PatchWork"),
 '/auto-repair':("PatchWork for auto repair shops | Websites that pick up when you can't","Websites for auto repair shops | PatchWork"),
 '/shops':("PatchWork for small shops | Websites that pick up when you can't","Websites for small shops | PatchWork")}
GA_OLD="if (h.indexOf('tel:') === 0) gtag('event', 'click_call'"
GA_NEW="if (h.indexOf('tel:') === 0 || h.indexOf('sms:') === 0) gtag('event', 'click_call'"
OGIMG='https://patchworkhelp.com/og-1200x630.png'

# ---------- JS: index (GA handler, titles, areaServed) ----------
def js_index(s):
    s=rep(s,GA_OLD,GA_NEW,1,'index.js GA sms')
    for path,(o,n) in TITLES.items(): s=rep(s,'`'+o+'`','`'+n+'`',1,f'index.js title {path}')
    s=rep(s,'areaServed:[{"@type":`Country`,name:`United States`}]',
          'areaServed:[{"@type":`Country`,name:`United States`},{"@type":`City`,name:`Salt Lake City`,containedInPlace:{"@type":`State`,name:`Utah`}},{"@type":`City`,name:`West Jordan`,containedInPlace:{"@type":`State`,name:`Utah`}}]',1,'index.js areaServed')
    return s
rw('assets/index-BtMvim8H.js',js_index)

# ---------- JS: site shell (header + footer Call/Text) ----------
def js_shell(s):
    s=rep(s,'(0,t.jsx)(`a`,{href:`/#start`,className:`'+START+'`,children:`Start here`})',
      '(0,t.jsxs)(`div`,{className:`flex items-center gap-2`,children:['
      '(0,t.jsx)(`a`,{href:`'+TEL+'`,"aria-label":`Call PatchWork at '+NUM+'`,className:`'+PILL+'`,children:`Call`}),'
      '(0,t.jsx)(`a`,{href:`'+SMS+'`,"aria-label":`Text PatchWork at '+NUM+'`,className:`'+PILL+'`,children:`Text`}),'
      '(0,t.jsx)(`a`,{href:`/#start`,className:`'+START+'`,children:`Start here`})]})',1,'shell header')
    s=rep(s,'children:`Serving Salt Lake City & West Jordan`}),',
      'children:`Serving Salt Lake City & West Jordan`}),'
      '(0,t.jsx)(`a`,{href:`'+TEL+'`,className:`text-sm font-semibold text-lime`,children:`Call '+NUM+'`}),'
      '(0,t.jsx)(`a`,{href:`'+SMS+'`,className:`text-sm font-semibold text-lime`,children:`Text '+NUM+'`}),',1,'shell footer')
    return s
rw('assets/site-shell-BWvGVoBg.js',js_shell)

# ---------- JS: home route (hero buttons + form) ----------
def js_routes(s):
    s=rep(s,'(0,u.jsx)(`a`,{href:`/#hear-it-answer`,className:r,children:`Hear it answer`})]})]}),(0,u.jsx)(b,{})',
      '(0,u.jsx)(`a`,{href:`/#hear-it-answer`,className:r,children:`Hear it answer`})]}),'
      '(0,u.jsxs)(`div`,{className:`mt-3 flex flex-col gap-3 sm:flex-row sm:items-center`,children:['
      '(0,u.jsx)(`a`,{href:`'+TEL+'`,className:r,children:`Call '+NUM+'`}),'
      '(0,u.jsx)(`a`,{href:`'+SMS+'`,className:r,children:`Text '+NUM+'`})]})]}),(0,u.jsx)(b,{})',1,'routes hero')
    s=rep(s,'onSubmit:e=>e.preventDefault(),',
      'onSubmit:e=>{e.preventDefault();let f=e.currentTarget;if(f.company_website&&f.company_website.value)return;let o=f.querySelector(`.ok`);o&&(o.hidden=!1)},',1,'routes form submit (preview: no delivery)')
    s=rep(s,'autoComplete:`email`,className:`'+INPUT+'`}),',
      'autoComplete:`email`,className:`'+INPUT+'`}),'
      '(0,u.jsx)(`label`,{className:`block text-sm font-semibold`,htmlFor:`website`,children:`Website URL`}),'
      '(0,u.jsx)(`input`,{id:`website`,name:`website`,autoComplete:`url`,className:`'+INPUT+'`}),',1,'routes form website field')
    s=rep(s,'type:`submit`,disabled:!0,className:`inline-flex min-h-12 w-full items-center justify-center rounded-full bg-purple font-semibold text-paper opacity-60`',
      'type:`submit`,className:`inline-flex min-h-12 w-full items-center justify-center rounded-full bg-purple font-semibold text-paper`',1,'routes form enable submit')
    s=rep(s,'children:[`Form coming soon. Email us for now.`,` `,','children:[`Or email us:`,` `,',1,'routes form coming-soon line')
    return s
rw('assets/routes-Cs3uberG.js',js_routes)

# ---------- HTML ----------
pages=[]
for dp,dn,fn in os.walk(OUT):
    if 'index.html' in fn: pages.append(os.path.relpath(os.path.join(dp,'index.html'),OUT))
pages.sort()
PLATFORM_OG=('<meta name="twitter:card" content="summary_large_image"><meta property="og:title" content="PatchWork | Websites that pick up when you can&#39;t"><meta property="og:description" content="Phone-friendly websites, website fixes and an always-on assistant that answers your calls, for small businesses that need to be found and trusted."><meta property="og:image" content="https://patchwork.grok.me/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">')
def html_page(rel):
    path='/'+os.path.dirname(rel) if os.path.dirname(rel) else '/'
    def fn(s):
        L=f'{rel}'
        s=rep(s,GA_OLD,GA_NEW,1,L+' GA sms')
        s=rep(s,PLATFORM_OG,'',1,L+' remove platform-injected og/twitter (old og.jpg)')
        if path in TITLES:
            o,n=TITLES[path]
            ot='<title>'+o.replace("'",'&#x27;')+'</title>'
            s=rep(s,ot,'<title>'+n+'</title>',1,L+' title')
        title=re.search(r'<title>(.*?)</title>',s).group(1)
        desc=re.search(r'<meta name="description" content="(.*?)"/>',s).group(1)
        canon=re.search(r'<link rel="canonical" href="(.*?)"/>',s).group(1)
        s=rep(s,'<meta name="robots" content="index, follow"/>',
          '<meta name="robots" content="index, follow"/>'
          '<meta property="og:type" content="website"/><meta property="og:site_name" content="PatchWork"/>'
          f'<meta property="og:url" content="{canon}"/><meta property="og:title" content="{title}"/>'
          f'<meta property="og:description" content="{desc}"/><meta property="og:image" content="{OGIMG}"/>'
          '<meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/>',1,L+' og block')
        s=rep(s,'<meta property="og:image:alt" content="PatchWork: websites and website fixes for small businesses"/>',
          '<meta property="og:image:alt" content="PatchWork: websites and website fixes for small businesses"/><meta name="twitter:card" content="summary_large_image"/>',1,L+' twitter:card position')
        s=rep(s,'<meta name="twitter:site" content="@KitKat111086"/>',
          '<meta name="twitter:site" content="@KitKat111086"/>'
          f'<meta name="twitter:title" content="{title}"/><meta name="twitter:description" content="{desc}"/><meta name="twitter:image" content="{OGIMG}"/>',1,L+' twitter title/desc/image')
        s=rep(s,'"areaServed":[{"@type":"Country","name":"United States"}]',
          '"areaServed":[{"@type":"Country","name":"United States"},{"@type":"City","name":"Salt Lake City","containedInPlace":{"@type":"State","name":"Utah"}},{"@type":"City","name":"West Jordan","containedInPlace":{"@type":"State","name":"Utah"}}]',1,L+' areaServed')
        # header
        s=rep(s,f'<a href="/#start" class="{START}">Start here</a>',
          f'<div class="flex items-center gap-2"><a href="{TEL}" aria-label="Call PatchWork at {NUM}" class="{PILL}">Call</a>'
          f'<a href="{SMS}" aria-label="Text PatchWork at {NUM}" class="{PILL}">Text</a>'
          f'<a href="/#start" class="{START}">Start here</a></div>',1,L+' header')
        # footer
        s=rep(s,'<p class="text-sm text-lime-soft">Serving Salt Lake City &amp; West Jordan</p>',
          '<p class="text-sm text-lime-soft">Serving Salt Lake City &amp; West Jordan</p>'
          f'<a href="{TEL}" class="text-sm font-semibold text-lime">Call {NUM}</a><a href="{SMS}" class="text-sm font-semibold text-lime">Text {NUM}</a>',1,L+' footer')
        if path=='/':
            s=rep(s,f'<a href="/#hear-it-answer" class="{SEC}">Hear it answer</a></div>',
              f'<a href="/#hear-it-answer" class="{SEC}">Hear it answer</a></div>'
              f'<div class="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center"><a href="{TEL}" class="{SEC}">Call {NUM}</a><a href="{SMS}" class="{SEC}">Text {NUM}</a></div>',1,L+' hero')
            s=rep(s,f'autoComplete="email" class="{INPUT}" name="email"/>',
              f'autoComplete="email" class="{INPUT}" name="email"/><label class="block text-sm font-semibold" for="website">Website URL</label><input id="website" autoComplete="url" class="{INPUT}" name="website"/>',1,L+' form website')
            s=rep(s,'<button type="submit" disabled="" class="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-purple font-semibold text-paper opacity-60">',
              '<button type="submit" class="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-purple font-semibold text-paper">',1,L+' form enable')
            s=rep(s,'Form coming soon. Email us for now.<!-- --> ','Or email us:<!-- --> ',1,L+' form coming-soon line')
        return s
    rw(rel,fn)
for rel in pages: html_page(rel)

rw('sitemap.xml',lambda s: rep(s,'<lastmod>2026-11-02</lastmod>','<lastmod>2026-12-04</lastmod>',13,'sitemap lastmod'))
# ---------- deploy layout: /plumbers -> plumbers.html (drop-trailing-slash) ----------
DEP=os.path.join(ROOT,'preview-worker','public')
if os.path.exists(DEP): shutil.rmtree(DEP)
shutil.copytree(OUT,DEP)
for rel in pages:
    if rel=='index.html': continue
    d=os.path.dirname(rel); os.rename(os.path.join(DEP,rel),os.path.join(DEP,d+'.html'))
for dp,dn,fn in sorted(os.walk(DEP),reverse=True):
    if not fn and not dn: os.rmdir(dp)
open(os.path.join(ROOT,'build-log.txt'),'w').write('\n'.join(log)+'\n')
print(len(log),'replacements OK;',len(pages),'pages')

import json
json.dump(PAIRS,open('/workspace/patchwork-live-dec4/rewrite-test-worker/pairs-all.json','w'))
