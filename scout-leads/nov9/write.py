import json,re
F="/workspace/scout-leads/send-schedule-2026-10-20.md"
s=open(F).read()
days=json.load(open("days.json"))
pre,post=s.split("## OVERFLOW:",1)
old_n=len(re.findall(r"^### ",pre,flags=re.M))
out=[]
for n,d,items in days:
    out.append(f"## Day {n}, {d}\n")
    for x in items:
        src = x["src"] if x["kind"]=="web" else f"Jeffrey Dean speed-to-lead list ({x['src']}); released Nov 9 (Kelly: \"I want her to reach out to all that she can\")"
        lines=[f"### {x['name']}",f"- Date: {d}",f"- Trade: {x['group']}",f"- Pitch: {'speed-to-lead' if x['kind']=='stl' else 'website (Nextdoor, no site)'}",f"- Source: {src}",f"- Address: {x['email']}",f"- Subject: {x['subj']}"]
        if x["note"]: lines.append(f"- Note: {x['note']}")
        out.append("\n".join(lines)+"\n\n"+x["body"]+"\n\nCeleste, PatchWork\nhttps://patchwork.grok.me\n")
new="\n".join(out)+"\n"
total=old_n+sum(len(i) for _,_,i in days)
pre=pre.rstrip("\n")+"\n\n"+new
# ON HOLD: mark moved
where={x["email"].lower():(n,d) for n,d,items in days for x in items}
def mark(m):
    line=m.group(0)
    em=re.search(r"[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.[a-z]+",line)
    if em and em.group(0).lower() in where:
        n,d=where[em.group(0).lower()]
        return f"- MOVED to Day {n} ({d}): "+line[2:]
    return line
post=re.sub(r"^- .*$",mark,post,flags=re.M)
post=post.replace("## ON HOLD: Speed-to-lead prospects (do NOT schedule or send)",
"## ON HOLD: Speed-to-lead prospects\n\nNov 9: Kelly approved the speed-to-lead pitch (her words in Jeffrey Dean's chat, Nov 9 8:47 AM MT: \"I want her to reach out to all that she can\"). Every lead below marked MOVED is now scheduled in Days 21-28 with subject \"Quick idea for new inquiries\". The Oct 19 list (Luxury Decks And Fence, I KNOW A GUY HVAC, Superior Rain Gutters, North Star Heating & Air, Heptech) and the Oct 20 list (KT Hardwoods, Cottonwood Carpet Cleaning, Salt Lake Monument, Hans Monuments, Cottonwood Landscapes) were never emailed and are also scheduled in Days 21-28. Still HELD / SKIPPED (do NOT send):\n- NC Studio Utah (ncstudioutah@gmail.com): email only in site page data; not confirmed elsewhere.\n- Liberty Duet Apartments (alice.e@cowboyproperties-leasing.com): only in site page data; not confirmed elsewhere (an Exa directory listing shows libertyduet@cowboyproperties.com, single source, unverified).\n- Pilkington Metal Finishing (RFQ@pioneermetal.com): quote-request inbox only; weak fit.\n- Website leads from Nov 6 handoff: Dan's Massage Therapy (mastermassuer@yaoo.com, unconfirmed typo domain), Intimacy Institute SLC (fit/pitch unclear), Diana cleaning (too thin). See verification-2026-11-06.md.\n")
hdr_old=s.split("\n")[2]
hdr_new=(f"{total} scheduled first-time emails across Days 1-28 (0 overflow). " + hdr_old.split(" scheduled first-time emails (0 overflow, +15 new on hold) ",1)[1].replace("Fri Nov 14 is now the final scheduled day.","")
 + " Nov 9: Kelly approved the speed-to-lead pitch and asked to reach out to all held leads; 57 speed-to-lead prospects plus 2 Nov 6 website leads (Candelaria Services Handyman, The Handyman) were added as Day 21 (Mon Nov 16) through Day 28 (Wed Nov 25), about 10 AM MT, max 8 per day, one per trade per day. Wed Nov 25 is now the final scheduled day.")
pre=pre.replace(hdr_old,hdr_new,1)
open(F,"w").write(pre+"## OVERFLOW:"+post)
print(old_n,total)
