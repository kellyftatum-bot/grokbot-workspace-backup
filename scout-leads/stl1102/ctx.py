import re,html,sys
for slug,key in [a.split('::') for a in sys.argv[1:]]:
    r=open(f'live/{slug}.html',errors='ignore').read()
    t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',r,flags=re.S|re.I))))
    head=re.search(r'([\d.]+) (\d+) reviews',t)
    addr=re.findall(r'"streetAddress":"([^"]+)"',r)[:1]; city=re.findall(r'"addressLocality":"([^"]+)"',r)[:1]
    em=sorted(set(re.findall(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-zA-Z]{2,6}\b',t)))
    print('#####',slug,addr,city,head.group(0) if head else '','emails',em)
    i=t.find(key); print(t[max(0,i-400):i+350] if i>=0 else 'KEY NOT FOUND'); print()
