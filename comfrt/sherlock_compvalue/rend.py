import re,sys
for fn in sys.argv[1:]:
    s=open(fn,errors='ignore').read()
    nos=re.sub(r'<script\b[^>]*>.*?<\/script>',' ',s,flags=re.S)
    print('=====',fn,'total',len(s),'noscript',len(nos))
    for name,blob in [('all',s),('noscript',nos)]:
        counts={}
        for pat in [r'Comp\.? ?[Vv]alue', r'Comp value', r'Comp\. Value', r'Comparable Product Value', r'Our Price', r'Compare Price', r'pricingStacked', r'CompValue__', r'compValueText']:
            counts[pat]=len(re.findall(pat,blob))
        print('  ',name,counts)
    for m in list(re.finditer(r'>Comp\.? ?[Vv]alue',nos))[:3]:
        print('   RENDERED:',re.sub(r'\s+',' ',nos[max(0,m.start()-300):m.end()+60]))
    for m in list(re.finditer(r'>Comparable Product Value',nos))[:1]:
        print('   RENDERED CPV:',re.sub(r'\s+',' ',nos[max(0,m.start()-300):m.end()+30]))
