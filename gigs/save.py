
import json,shutil
p='/home/box/agent-data/agents/5eac80cb-c0ee-4148-bddd-1b0ecbb5bf25/gig-tracker.json'
shutil.copy(p,p+'.bak')
d=json.load(open(p))
new=[
("40830100","Accurate PDF Contact Data Entry","https://www.freelancer.com/projects/google-sheets/Accurate-PDF-Contact-Data-Entry","$250-750 fixed (avg $302, 32 bids)","Sherlock/data entry",8,"$300 / 3 days"),
("40830089","AI Prompts: Luxe Futuristic Streetwear","https://www.freelancer.com/projects/ai-content-creation/Prompts-Luxe-Futuristic-Streetwear","$250-750 fixed (avg $350, 46 bids)","Marley images",8,"$350 / 5 days"),
("40829334","Beginner-Focused Educational Blog Writing","https://www.freelancer.com/projects/blog-writing/Beginner-Focused-Educational-Blog-Writing","$250-750 fixed (avg $322, 73 bids)","Sherlock writing",7,"$320 / 5 days"),
("40829125","WhatsApp Promo Message Typing","https://www.freelancer.com/projects/data-entry/WhatsApp-Promo-Message-Typing","$250-750 fixed (avg $321, 35 bids)","data entry/writing",7,"$320 / 3 days"),
("40829957","Saudi Remittance Rates Research","https://www.freelancer.com/projects/research/Saudi-Remittance-Rates-Research","$250-750 fixed (avg $322, 43 bids)","Sherlock research",7,"$320 / 5 days"),
]
for i,t,u,pay,bot,sc,sb in new:
  d['shown'].append({"id":i,"title":t,"url":u,"pay":pay,"bot":bot,"score":sc,"suggested_bid":sb,"date":"2026-11-22","source":"freelancer"})
d['skipped_nov22']=[{"id":"40830203","title":"Futuristic Streetwear Prompt Creation","reason":"near-duplicate of shown prompt gigs (same series)"},{"id":"40830075","title":"Neon Cyberpunk Prompt Pack","reason":"same prompt-pack series; backup"},{"id":"40829222","title":"Tech Skills Blog Articles Needed","reason":"same client series as beginner blog; backup"},{"id":"40829331","title":"How-To Blog Articles For Beginners","reason":"same series; backup"},{"id":"40830095","title":"Product-Driven Social Media Copy","reason":"INR avg ~$175, ongoing; backup"},{"id":"40830047","title":"Spokesperson + screen recording YouTube video","reason":"needs human on camera"}]
json.dump(d,open(p,'w'),indent=1)
print(len(d['shown']))

