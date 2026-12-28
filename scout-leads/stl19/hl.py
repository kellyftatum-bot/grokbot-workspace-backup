import json,re,sys
s=open(sys.argv[1]).read(); s=s[s.find('{'):s.rfind('}')+1]
d=json.loads(s)
for r in d['results']['web']:
    hs=r.get('contents',{}).get('highlights',[]) or r.get('snippets',[])
    hits=[h for h in hs if re.search(r'call(ed)? (me |us )?back|never (called|returned|responded|heard|answer)|no response|didn.t (respond|answer|return)|not returning|unanswered|voicemail',h,re.I)]
    print("##",r['url'],"|",r['title'][:80])
    for h in hits[:3]:
        m=re.search(r'.{0,250}(call(ed)? (me |us )?back|never (called|returned|responded|heard|answer)|no response|didn.t (respond|answer|return)|not returning|unanswered|voicemail).{0,200}',h.replace("\n"," "),re.I)
        print("  >",m.group(0) if m else h[:300])
