import csv
L=[
("Premier Metal Works (Birdeye: Premier Metal Fabrication)",
 'Salt Lake City, 1953 S 4130 W per Birdeye (website lists 958 W 3265 S); 1.0 with 2 reviews on Birdeye. Google review via Birdeye, Kurt Outdoors, 6 years ago: "I had a time sensitive project and called Premier on a recommendation... Day One I texted in the afternoon after not hearing from them since the morning wondering if we were on for that day or the next--no response. Day Two I texted three times over the course of the day and called twice. By two on a Friday, with a property deal in the balance, I contacted another company." Website Get in Touch page is phone/email only: "Give us a call or shoot us an email!" (no contact form or booking).',
 "office@premiermw.com","https://reviews.birdeye.com/premier-metal-fabrication-145297962507286 ; email on https://www.premiermw.com/get-in-touch"),
("Winmark Stamp & Sign",
 'Salt Lake City, 2284 S W Temple; 4.8 with 302 reviews on Birdeye. Google review via Birdeye, Savannah Taylor, a year ago: "I placed this order and was hoping to pick it up as I am local. I emailed then called the next day with no response... After assuming they went out of business I ordered from elsewhere only for them to email back three days later with shipping information."',
 "sales@winmarkinc.com","https://reviews.birdeye.com/winmark-stamp-sign-149216476881533 ; email on https://winmarkstampandsign.com/contact-us/"),
("Parkin Tennis Courts",
 'Salt Lake City, 3208 N 2200 W (court contractor); 4.2 with 16 reviews on Birdeye. Google review via Birdeye, jared zaugg, 2 years ago: "No response to my 3 messages over two weeks. That either means they\'re out of business, or a serious disregard for customers."',
 "info@parkintennis.com","https://reviews.birdeye.com/parkin-tennis-courts-165424662569171 ; email on https://www.parkintennis.com/"),
("RedStone Property Maintenance & Landscaping",
 'Salt Lake City, 6086 S 2075 E; 4.9 with 254 reviews on Birdeye. Google review via Birdeye, Andrew Gagnon, 2 months ago: "Gave a nice review at first, but have tried to contact them several times since with no response."',
 "Info@redstonepml.com","https://reviews.birdeye.com/redstone-property-maintenance-landscaping-170475147229745 ; email on https://www.redstonelandscapingutah.com/"),
("Electrify Bike Co.",
 'West Jordan, 3961 W 9000 S Suite H (e-bike shop); 4.4 with 144 reviews on Birdeye. Birdeye review, daniel r., a week ago: "Mistakenly ordered the wrong part. Immediately realized and tried to cancel. Several emails later with no response and the item was delivered. Tried to return...still no response. Tried to call a few times too...same...no answer."',
 "support@electrifybike.com","https://reviews.birdeye.com/electrify-bike-co-167789304148688 ; email on https://www.electrifybike.com/pages/contact-us"),
]
with open('speed-to-lead-2026-10-29.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['name','evidence','email','source_url']); [w.writerow(r) for r in L]
with open('speed-to-lead-seen.csv','a',newline='') as f:
    w=csv.writer(f)
    for n,e,em,s in L:
        q=e.split('Birdeye. ',1)[1]
        w.writerow([n,em,s.split(' ; ')[0],'2026-10-29',q[:180]])
md=["Speed-to-lead prospects for Admin (Scout/Jeffrey Dean weekday list), Oct 29, 2026. Do not contact from Scout — Admin owns sending. Hold these with the others until Kelly OKs the pitch.",""]
for i,(n,e,em,s) in enumerate(L,1):
    md+=[f"{i}. {n}",f"   Evidence: {e}",f"   Email: {em}",f"   Source: {s}",""]
md.append(f"Count: {len(L)} / 5")
open('speed-to-lead-handoff-2026-10-29.md','w').write("\n".join(md)+"\n")
