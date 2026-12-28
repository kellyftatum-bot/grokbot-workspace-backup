
import re,html,sys
for f in sys.argv[1:]:
    h=open('pages/'+f).read()
    t=re.sub(r'<script.*?<\/script>|<style.*?</style>','',h,flags=re.S)
    t=html.unescape(re.sub('<[^>]+>',' ',t)); t=' '.join(t.split())
    print('=====',f,len(h))
    i=t.find('$'); print(t[max(0,i-300):i+500])
    for kw in ['InStoreOnly','In Stock','Out of Stock','Ship','pickup','Pick']:
        j=t.find(kw)
        if j>=0: print('  ',kw,':',t[max(0,j-100):j+150])
    # json availability
    for m in list(re.finditer(r'"(?:availability|inventoryStatus|skuAvailability)"\s*:\s*"?([^",}]{1,60})',h))[:8]: print('  json',m.group(0)[:100])
    sizes=re.findall(r'"(?:size|Size)"\s*:\s*"([^"]{1,8})"',h)
    print('  sizes', sorted(set(sizes))[:20])
