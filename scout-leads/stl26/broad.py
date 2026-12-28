import re,html,glob,csv,os
seen=set()
for f in ['speed-to-lead-seen.csv','seen-businesses.csv']:
    for row in csv.reader(open(f,errors='ignore')):
        if row: seen.add(re.sub(r'\W','',row[0].lower())[:12])
PAT=r"(never (got|get|received|heard|returned|called|call)[^.]{0,40}(back|call|response|reply)|no (return )?(call|response|reply)s? back|not returning (my )?(calls|emails)|didn'?t (call|get|hear) back|never responded|no one (answers|answered|returned|called)|(won'?t|don'?t|doesn'?t|didn'?t) (answer|return) (the|their|my)? ?(phone|calls?|emails?)|left (several |multiple |a few )?(messages|voicemails)[^.]{0,60}(no|never)|unable to reach|hard to get a hold|impossible to reach|never answer)"
done=set()
for f in sorted(glob.glob('stl*/bdc/*.html')):
    slug=os.path.basename(f)
    if slug in done: continue
    done.add(slug)
    r=html.unescape(open(f,errors='ignore').read())
    m=re.search(r'<title>([^<]+)',r); title=m.group(1) if m else slug
    name=title.split(' - ')[0]
    if re.sub(r'\W','',name.lower())[:12] in seen: continue
    loc=re.findall(r'"addressLocality":"([^"]+)"',r)
    loc=loc[0] if loc else '?'
    if not re.search(r'salt lake|west jordan',loc,re.I): continue
    paras=set(re.findall(r'read-more-paragraph[^>]*>([^<]{20,1500})<',r))
    hits=[p for p in paras if re.search(PAT,p,re.I)]
    if hits:
        url=re.findall(r'"url":"(https?://(?!reviews\.birdeye|birdeye)[^"]+)"',r)
        print('##',name,'|',loc,'|',slug,'|',url[:1])
        for h in hits[:2]:
            mm=re.search(PAT,h,re.I); print('   >',h[max(0,mm.start()-150):mm.end()+120])
