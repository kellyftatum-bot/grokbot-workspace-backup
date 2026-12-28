import re,html,glob,sys
for slug,key in [a.split('::') for a in sys.argv[1:]]:
    f=glob.glob(f'stl*/bdc/{slug}*.html')[0]
    r=open(f,errors='ignore').read()
    t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',r,flags=re.S|re.I))))
    head=re.search(r'([\d.]+) (\d+) reviews',t)
    addr=re.findall(r'"streetAddress":"([^"]+)"',r)[:1]; cat=re.findall(r'<title>([^<]+)',r)[:1]
    print('#####',f,cat,addr,head.group(0) if head else '')
    i=t.find(key); print(t[max(0,i-500):i+400]); print()
