import re,glob,json,os
out={}
for f in sorted(glob.glob('/workspace/amazon_disputes/source/*.txt')):
    t=open(f).read()
    lines=[re.sub(r'\s+',' ',l).strip() for l in t.splitlines()]
    lines=[l for l in lines if l and not l.startswith('https://www.amazon.com') and not re.match(r'^\d+/\d+/\d+, ',l)]
    on=os.path.basename(f)[:-4]
    d={'order':on}
    T=' '.join(lines)
    d['date']=re.search(r'Order placed (\w+ \d+, \d{4})',T).group(1)
    m=re.search(r'(Visa|Cyprus Debit|[A-Za-z ]+?) •••• (\d{4})',T); d['card_label']=m.group(1).split()[-1] if m.group(1).startswith('Cyprus')==False else 'Cyprus Debit'; d['card']=m.group(2)
    for k,p in [('subtotal',r'Item\(s\) Subtotal: (\$[\d.,]+)'),('shipping',r'Shipping & Handling: (\$[\d.,]+)'),('tax',r'Estimated tax to be (\$[\d.,]+)'),('total',r'Grand Total: (\$[\d.,]+)')]:
        d[k]=re.search(p,T).group(1)
    # status = line after 'Grand Total' line
    gi=[i for i,l in enumerate(lines) if 'Grand Total' in l][0]
    d['status']=lines[gi+1]
    # items
    items=[];buf=[];start=gi+2
    if d['status']=='Attempting to Cancel':
        while not lines[start].endswith('order status changes.'): start+=1
        start+=1
    i=start; sellers=[]
    while i<len(lines):
        l=lines[i]
        if l.startswith('Sold by:'):
            title=' '.join(buf); price=lines[i+2] if lines[i+1].startswith('Supplied') else lines[i+1]
            items.append({'title':title,'short':title.split('|')[0].strip(),'price':price}); sellers.append(l[8:].strip()); buf=[]; i+=3; continue
        if l.startswith('Back to top'): break
        buf.append(l); i+=1
    d['items']=items; d['sellers']=sorted(set(sellers))
    out[on]=d
json.dump(out,open('/workspace/amazon_disputes/orders.json','w'),indent=1,ensure_ascii=False)
for k,d in out.items():
    print(k,d['date'],d['card_label'],d['card'],d['total'],d['shipping'],d['status'],d['sellers'],len(d['items']), sum(float(x['price'][1:]) for x in d['items']), d['subtotal'])
    for it in d['items']: print('   ',it['price'],it['short'][:90])
