import re,html,sys
for fn,pat in zip(sys.argv[1::2],sys.argv[2::2]):
    r=open(fn).read()
    t=html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',r,flags=re.S|re.I))); t=re.sub(r'\s+',' ',t)
    print("=====",fn)
    for m in re.finditer(pat,t,re.I): print("  ...",t[max(0,m.start()-600):m.end()+300],"\n")
