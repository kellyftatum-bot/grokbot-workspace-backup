import csv
P=[
("Partlow Investment Properties",
 'Salt Lake City property management/rentals company (352 W Reed Ave, 3.4 stars, 663 reviews on Birdeye). Google review via Birdeye, Lutz, 5 months ago: "I tried for over a week to schedule a showing for one of their rental properties. After the initial contact they asked me to call their office to set up a tour. They don\'t answer their phones and after multiple messages, texts, and emails they still have yet to respond." Update: "Over a week of leaving voicemails, no response." Their own contact page admits "Property management makes for busy phones!" and staff "may not always be available to answer your call immediately."',
 "partlowprop@yahoo.com",
 "https://reviews.birdeye.com/partlow-investment-properties-169816924590063 ; email on https://partlowrents.com/contact",
 "Review: prospective renter couldn't get a showing; no answer to calls/texts/emails for over a week"),
("Maternal Massage & Skin",
 'Salt Lake City prenatal/postpartum massage studio (3900 S 715 E #211, 4.8 stars, 199 reviews on Birdeye). Google review via Birdeye, Kelly Asao, 3 months ago (old review text): "They will not get back to you or answer the phone or text messages. I requested an appointment on June 25th for a massage on July 9th. They never got back to me. I called several times and always got voicemail and left messages." The reviewer notes they responded only after the review was posted.',
 "info@MaternalMassageUtah.com",
 "https://reviews.birdeye.com/maternal-massage-166590311775206 ; email on https://www.maternalmassageutah.com/contact",
 "Review: appointment request never answered; calls went to voicemail"),
("Tsosie Law",
 'West Jordan law firm (8977 S 1300 W #2101, 1.0 stars, 2 reviews on Birdeye). Google review via Birdeye, Deirdre Yazzie, a year ago: "No follow through on their part, never called back though we tried numerous times to set up services when they said they would follow through there was none just a waste of time." A would-be client lost on intake follow-up.',
 "info@tsosie-law.com",
 "https://reviews.birdeye.com/tsosie-law-177749583489491 ; email on https://tsosie-law.com/contact",
 "Review: prospective client tried numerous times to set up services; never called back"),
("Landscape Management Services (LMS Inc.)",
 'West Jordan landscape construction/maintenance company (6116 W 9860 S, 4.0 stars, 90 reviews on Birdeye). Google reviews via Birdeye: Katalina Dean, 2 months ago: "You can\'t get a hold of a live person, you have to leave a message or email and I did both at least 10 times. They never responded just ignored my request for better quality." Heather Stewart, a month ago: "I called the company to alert them. No one cared to call back and at least apologize."',
 "marketing@lms-utah.com",
 "https://reviews.birdeye.com/landscape-management-services-156221382315963 ; email on https://www.superpages.com/west-jordan-ut/bpp/landscape-management-serv-8164854",
 "Reviews: messages/emails left 10+ times with no response; no callback"),
("Trevor Therapy & Associates",
 'Salt Lake City therapy and medication-management practice (4190 S Highland Dr Suite 211, 4.2 stars, 5 reviews on Birdeye). Google review via Birdeye, Anonymous, a year ago: "They NEVER answer their phones. If you need therapy or are in a mental health crisis, don\'t waste your time trying to contact them." Their contact page says receptionists are only available Mon-Fri 9 AM-5 PM.',
 "info@trevortherapy.com",
 "https://reviews.birdeye.com/trevor-therapy-associates-176995785902632 ; email on https://www.trevortherapy.com/contact",
 "Review: they never answer their phones; receptionists only 9-5 weekdays"),
]
with open('speed-to-lead-2026-10-27.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['name','evidence','email','source_url'])
    for n,e,m,s,_ in P: w.writerow([n,e,m,s])
with open('speed-to-lead-seen.csv','a',newline='') as f:
    w=csv.writer(f)
    for n,e,m,s,sm in P: w.writerow([n,m,s.split(' ; ')[0],'2026-10-27',sm])
md=["# Speed-to-lead handoff — 2026-10-27","","Speed-to-lead prospects for Admin (Scout/Jeffrey Dean weekday list). Do not contact from Scout — Admin owns sending. Hold these with the others until Kelly OKs the pitch.",""]
for i,(n,e,m,s,_) in enumerate(P,1):
    md+= [f"## {i}. {n}",f"- Evidence: {e}",f"- Email: {m}",f"- Source: {s}",""]
md.append(f"Count: {len(P)} / 5")
open('speed-to-lead-handoff-2026-10-27.md','w').write("\n".join(md)+"\n")
