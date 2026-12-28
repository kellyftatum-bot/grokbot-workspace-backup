import csv
L=[
("Cannon Law Group",
 'Salt Lake City, 53 S 600 E; 2.9 with 23 reviews on Birdeye. Google review via Birdeye, Spagett, 9 months ago: "Richard Lane Jenson unresponsive to emails and calls." (Website has a contact page that lists info@cannonlawgroup.com.)',
 "info@cannonlawgroup.com","https://reviews.birdeye.com/cannon-law-group-156222406490142 ; email on https://www.cannonlawgroup.com/contact"),
("The Law Office of Grant D. Gilmore, PLLC",
 'Salt Lake City, 53 S 600 E; 3.0 with 4 reviews on Birdeye. Contact page is email-only (mailto link, no contact form or booking). Google review via Birdeye, Ty, 6 years ago: "I emailed this firm regarding a contract I signed... this firm never responded." (Older reviews are positive, so this is a single dated complaint.)',
 "grantdgilmorelaw@gmail.com","https://reviews.birdeye.com/the-law-office-of-grant-d-gilmore-pllc-155667612809541 ; email on https://grantdgilmorelaw.com/contact/"),
("Pilkington Metal Finishing",
 'Salt Lake City, 1225 Legacy View St (part of Pioneer Metal Finishing); 4.2 with 24 reviews on Birdeye. Google review via Birdeye, Ian Burrows, 4 years ago: "They don\'t respond to emails, they let jobs sit form 3 to 5 months, without letting me know why..." (The same reviewer later noted communication had gotten much better.) Email is Pioneer Metal Finishing\'s RFQ address, shown on its contact page, so it may route to quoting rather than a general inbox.',
 "RFQ@pioneermetal.com","https://reviews.birdeye.com/pilkington-metal-finishing-145723852365032 ; email on https://www.pioneermetal.com/contact/"),
("Wesley Green Roofing (site now branded American Roofing)",
 'South Salt Lake / Salt Lake City, 3637 S 300 W; 2.8 with 5 reviews on Birdeye. Google review via Birdeye, Heather Perry, 10 years ago: "We would call ask when things were getting done and they wouldn\'t know and wouldn\'t call us back when they said, we would have to call them after a week of not hearing from them." (Dated review; the business\'s own site now says American Roofing at the same address and phone.)',
 "amco@amcoroof.com","https://reviews.birdeye.com/wesley-green-roofing-148325880378968 ; email on https://www.wesleygreenroofing.com/"),
("ASI Appliance Services",
 'Salt Lake City, 359 W Ironwood Dr; 4.2 with 265 reviews on Birdeye. Birdeye review, Chelsea M., 5 years ago: "They did not call me Friday to tell me what time to expect them Monday, so I called them Monday... they came before the stated time never calling either of us." (Weaker signal: a missed confirmation call, not an unanswered lead.)',
 "asi@asiapplianceservice.com","https://reviews.birdeye.com/asi-appliance-services-156197353336489 ; email on https://www.applianceserviceut.com/"),
]
with open('speed-to-lead-2026-11-03.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['name','evidence','email','source_url']); [w.writerow(r) for r in L]
with open('speed-to-lead-seen.csv','a',newline='') as f:
    w=csv.writer(f)
    for n,e,em,s in L:
        w.writerow([n,em,s.split(' ; ')[0],'2026-11-03',e[:180]])
md=["Speed-to-lead prospects for Celeste/Admin (Scout/Jeffrey Dean weekday list), 2026-11-03. Do not contact from Scout; sending is owned by the email bot. Hold with the others until Kelly OKs the pitch.",""]
for i,(n,e,em,s) in enumerate(L,1):
    md+=[f"{i}. {n}",f"   Evidence: {e}",f"   Email: {em}",f"   Source: {s}",""]
md.append(f"Count: {len(L)} / 5")
open('speed-to-lead-handoff-2026-11-03.md','w').write("\n".join(md)+"\n")
