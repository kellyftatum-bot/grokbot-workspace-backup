import re,html,sys
for slug in sys.argv[1:]:
    import glob
    fn=glob.glob('bdc/*'+slug+'*.html')[0]; r=open(fn).read()
    t=html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',r,flags=re.S|re.I))); t=re.sub(r'\s+',' ',t)
    print("=====",fn, re.findall(r'"streetAddress":"([^"]+)"',r)[:1], re.findall(r'"addressLocality":"([^"]+)"',r)[:1], re.findall(r'"telephone":"([^"]+)"',r)[:1], sorted(set(re.findall(r'[\w.+-]+@[\w-]+\.[a-z]{2,6}\b',t))))
    for k in sys.stdin.readline().split('|') if False else []: pass
    for m in re.finditer(r'(never got a call|ghosted|won.t answer|no response|don.t respond|never called|didn.t return)',t,re.I):
        print("  ...",t[max(0,m.start()-600):m.end()+250]);print()
