import re,html,sys
raw=open(sys.argv[1]).read()
s=html.unescape(raw)
bounds=[(m.start(),m.group(1)) for m in re.finditer(r'"url":"(https://www\.kohls\.com/product/prd-\d+[^"]*)"',s)]
# dedupe consecutive same url
seen_urls=[]
for b,u in bounds:
    if not seen_urls or seen_urls[-1][1]!=u: seen_urls.append((b,u))
for i,(b,u) in enumerate(seen_urls):
    e=seen_urls[i+1][0] if i+1<len(seen_urls) else len(s)
    seg=s[b:e]
    title=re.search(r'<title>([^<]*)</title>',seg)
    print('==',u.split('?')[0].split('/')[4], '|', title.group(1)[:90] if title else '')
    out={}
    for m in re.finditer(r'"skuCode":\[0,"(\d+)"\]',seg):
        blk=seg[m.start():m.start()+8000]
        nxt=re.search(r'"skuCode":\[0,"\d+"\]',blk[20:])
        if nxt: blk=blk[:nxt.start()+20]
        size=re.search(r'"size":\[0,"([^"]*)"\]',blk)
        avail=re.search(r'"availability":\[0,"([^"]*)"\]',blk)
        low=re.search(r'"lowestApplicablePrice":\[0,([\d.]+)',blk)
        reg=re.search(r'"regularPrice":\[0,\{"minPrice":\[0,([\d.]+)',blk)
        sale=re.search(r'"salePrice":\[0,\{"minPrice":\[0,([\d.]+)',blk)
        out[m.group(1)]=(size.group(1) if size else None,avail.group(1) if avail else None,'lowest='+(low.group(1) if low else '-'),'reg='+(reg.group(1) if reg else '-'),'sale='+(sale.group(1) if sale else '-'))
    for k,v in out.items(): print('  ',k,v)
