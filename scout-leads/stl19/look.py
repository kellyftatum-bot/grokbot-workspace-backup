import re,html,sys,subprocess
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
for u in sys.argv[1:]:
    r=subprocess.run(["curl","-skL","-m","15","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
    t=re.sub(r'<script.*?</script>|<style.*?</style>','',r,flags=re.S|re.I)
    t=html.unescape(re.sub(r'<[^>]+>','\n',t)); lines=[l.strip() for l in t.split('\n') if l.strip()]
    print("===",u,"bytes",len(r),"forms",len(re.findall(r'<form',r,re.I)),"inputs",len(re.findall(r'<input|<textarea',r,re.I)))
    print(" emails:",set(re.findall(r'[\w.+-]+@[\w-]+\.[a-z.]{2,6}',t+" ".join(re.findall(r'mailto:([^"?]+)',r)))))
    print(" widgets:",set(m.lower() for m in re.findall(r'calendly|housecall|jobber|book now|book online|schedule online|get a quote|request a quote|free estimate|forms\.gle|docs\.google\.com/forms|jotform|typeform|wpforms|wpcf7|gform|hsforms|leadconnector|podium|elfsight|form',r,re.I)))
    print(" ",[l for l in lines if re.search(r'call|text|email|contact|quote|estimate|book',l,re.I) and len(l)<140][:12])
