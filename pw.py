import re,sys,html,subprocess,urllib.parse
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
for url in sys.argv[1:]:
    s=subprocess.run(['curl','-sL','-A',UA,url],capture_output=True,text=True).stdout
    # find headings followed by product links
    for m in re.finditer(r'<h2[^>]*>(.*?)</h2>',s,re.S):
        t=html.unescape(re.sub('<[^>]+>','',m.group(1))).strip()
        win=s[m.end():m.end()+6000]
        price=re.search(r'data-vars-ga-product-price="(\$[\d.,]+)"',win)
        link=re.search(r'data-vars-ga-product-link="([^"]+)"|walmart\.com%2Fip%2F([^&"%]+(?:%2F[^&"%]+)?)',win)
        l=None
        if link: l=link.group(1) or 'https://www.walmart.com/ip/'+urllib.parse.unquote(link.group(2))
        if re.search(r'butterfl|hummingbird|pink|rose|floral|ruffle',t,re.I): print(t,'|',price.group(1) if price else None,'|',l)
