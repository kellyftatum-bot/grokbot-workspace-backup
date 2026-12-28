import sys,re,html,urllib.parse
from gm import text
q=sys.argv[1]
t,raw=text("https://www.google.com/maps/search/"+urllib.parse.quote_plus(q)+"?hl=en")
# split raw by result cards: anchors with class hfpxzc have aria-label
cards=re.split(r'<a class="hfpxzc"',raw)[1:]
for c in cards:
    name=html.unescape(re.search(r'aria-label="([^"]+)"',c).group(1))
    seg=c[:20000]
    w=re.search(r'href="(https?://(?!www\.google|maps\.google|book\.|www\.gstatic)[^"]+)"[^>]*data-value="Website"',seg) or re.search(r'data-value="Website"[^>]*href="([^"]+)"',seg)
    rv=re.search(r'aria-label="([\d.]+) stars ([\d,]+) Reviews"',seg)
    addr=''
    print(f"{name} | {rv.group(1)+' ('+rv.group(2)+')' if rv else 'no rating'} | {html.unescape(w.group(1)) if w else 'NO SITE'}")
