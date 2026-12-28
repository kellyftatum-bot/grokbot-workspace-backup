
import re,sys
t=open(sys.argv[1]).read()
blocks=re.split(r'\n(?=\d+\. |#####)',t)
for b in blocks:
    if b.startswith('#####'): print(b.strip()); continue
    name=b.split('\n')[0][:110]
    if not re.search(r'puffer|insulat|down|jacket|parka',name,re.I): continue
    if re.search(r'women|boys|girls|kids|youth|track|windbreaker|beanie',name,re.I): continue
    sellers=re.findall(r'seller: (.*)',b); prices=re.findall(r'^\s*price: (.*)',b,re.M); pages=re.findall(r'page: (\S+)',b); lp=re.findall(r'list price: (.*)',b)
    print(name,'|','; '.join(sellers[:3]),'|','; '.join(prices[:3]),'|',lp[:1],'|',(pages[0].split('?')[0] if pages else ''))
