import sys,re,html,subprocess
UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
for u in sys.argv[1:]:
    p=subprocess.run(['curl','-s','-L','-m','30','-A',UA,'-w','\nHTTPSTATUS:%{http_code} %{url_effective}',u],capture_output=True,text=True,errors='ignore').stdout
    raw,_,st=p.rpartition('\nHTTPSTATUS:')
    t=re.sub(r'<script.*?</script>|<style.*?</style>','',raw,flags=re.S);t=html.unescape(re.sub(r'<[^>]+>',' ',t));t=re.sub(r'\s+',' ',t)
    name=re.sub(r'[^a-z0-9]','_',u.lower())[:80]
    open('site_'+name+'.txt','w').write(t)
    print('=====',u,st,'len',len(t)); print(t[:int(sys.argv[0] and 3500)])
