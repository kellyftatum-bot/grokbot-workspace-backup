import sys,subprocess,re,html,urllib.parse
def text(url,budget=15000):
    out=subprocess.run(["timeout","70","google-chrome","--headless=new","--no-sandbox","--disable-gpu",f"--virtual-time-budget={budget}","--window-size=1400,2000","--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36","--dump-dom",url],capture_output=True,text=True).stdout
    t=re.sub(r'<script.*?</script>|<style.*?</style>','',out,flags=re.S)
    t=html.unescape(re.sub(r'<[^>]+>','\n',t)); t=re.sub(r'[ \t]+',' ',t)
    return re.sub(r'\n\s*\n+','\n',t), out
if __name__=="__main__":
    mode=sys.argv[1]; q=sys.argv[2]
    if mode=="maps":
        url="https://www.google.com/maps/search/"+urllib.parse.quote_plus(q)+"?hl=en"
        t,raw=text(url)
        i=t.find("Google Maps"); s=t[i:]
        s=s.split("About this data")[0]
        s=re.sub(r'\nSearch reviews.*?\n(?=[A-Z][a-z]+ [A-Z])', '\n[review list]\n', s, flags=re.S)
        sites=set(re.findall(r'href="(https?://(?!www\.google|maps\.google|support\.google|policies\.google|accounts\.google|lh\d|play\.google|www\.gstatic)[^"]+)"',raw))
        print(s[:int(sys.argv[3]) if len(sys.argv)>3 else 3500]); print("LINKS:",[x for x in sites][:8]); print("OWNER_RESPONSES:",s.count("Response from the owner"))
    else:
        t,raw=text(q,8000)
        em=sorted(set(re.findall(r'[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.(?:com|net|org|co|us|biz|info)\b',raw)))
        print("EMAILS:",[e for e in em if not re.search(r'sentry|wix|example|godaddy|\.(png|jpg)',e)])
        kw=sys.argv[3] if len(sys.argv)>3 else r'quote|estimate|call|serv(e|ing)|book|schedul'
        for line in t.split("\n"):
            if re.search(kw,line,re.I) and len(line)<300: print(" |",line.strip())
