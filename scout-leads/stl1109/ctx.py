import re,html,subprocess,sys
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
PAT=r"(never (?:called|call|got a call|heard|returned|responded|answered|got back)|(?:didn.t|did not|won.t|wouldn.t|doesn.t|don.t|never) (?:call|return|respond|answer|get back|reply)|no call ?back|no response|not returning|unanswered|no one answer|nobody answer|hard to (?:reach|get a hold|get ahold)|unresponsive|took (?:days|weeks) to (?:respond|call|reply|get back)|ghost|voicemail (?:is )?full|still waiting (?:for|on) (?:a )?(?:call|response|quote))"
for u in sys.argv[1:]:
    r=subprocess.run(["curl","-skL","-m","25","-A",UA,u],capture_output=True,text=True,errors='ignore').stdout
    t=html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',r,flags=re.S|re.I)));t=re.sub(r'\s+',' ',t)
    print("=====",u, re.findall(r'<title>(.*?)</title>',r)[:1], re.findall(r'"streetAddress":"([^"]+)"',r)[:1], re.findall(r'"addressLocality":"([^"]+)"',r)[:1])
    for m in re.finditer(PAT,t,re.I):
        print("  >",t[max(0,m.start()-260):m.end()+160]); 
