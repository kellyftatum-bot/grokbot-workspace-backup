import csv,json
F=["service","account","amount","currency","billing_cycle","monthly_equiv","last_charge_date","next_renewal","next_renewal_estimated","status","payment_method","cancel_route","counted_in_total","notes"]
R=[
["Joi + Blokes Smart Supplements","chaos.in.a.camper@gmail.com",153.47,"USD","monthly",153.47,"2026-09-06 (scheduled per reminder)","2026-11-06","yes","active? (no receipts after Sept seen)","unknown","Joi+Blokes patient portal / reply to info@joiandblokes.com","yes","Reminder 8/30 said billed $153.47 on 9/6/2026; order confirmations Jun-Aug"],
["The X Subscription (Super)","kelly.f.tatum@gmail.com",100.00,"USD","monthly",100.00,"2026-10-15 ($54.23 first period)","2026-11-15","no","active - price increase pending (54.23 -> 100.00)","unknown (on PDF invoice)","x.com/settings/subscription (cancel by 2026-11-14)","yes","Replaced web SuperGrok (refunded $26.45)"],
["Quantum Fiber Internet","kelly.f.tatum@gmail.com",100.00,"USD","monthly",100.00,"2026-01-16 (latest receipt in email)","unknown (monthly ~16th)","yes","active (service-restoration notice 2026-10-26)","Visa ...3536","quantumfiber.com account / call","yes","Price for Life plan; only one receipt emailed in window"],
["SuperGrok via Google Play","kelly.f.tatum@gmail.com",32.52,"USD","monthly (receipt wording ambiguous: '$29.99 for 3 months, then $29.99/month starting Dec 28')",32.52,"2026-09-28","2026-12-28","no","POSSIBLE DUPLICATE of X Subscription Super (includes Grok)","Visa ...3536","Google Play > Payments & subscriptions > Subscriptions","yes","X cancellation email only mentions a SuperGrok refund of $26.45 - unclear whether that was this Play sub or a web one; verify in Play"],
["Wash Me Solar / SunElevated cleaning","kelly.f.tatum@gmail.com",306.00,"USD","annual",25.50,"2026-02-01 (scheduled)","2027-02-01","yes","active","card/bank on file","customer portal / sales@washmesolar.com / 801-210-1387","yes","Prepaid annual cleaning subscription"],
["HBO Max via Samsung Checkout (TV)","kelly.f.tatum@gmail.com",19.87,"USD","monthly",19.87,"2026-09-06","2026-10-06 (no Oct receipt found)","no","active? verify","Visa ...0025","Samsung TV or samsungcheckout.com","yes","$18.49 + $1.38 tax"],
["CapCut (Google Play)","kelly.f.tatum@gmail.com",10.83,"USD","monthly",10.83,"2026-09-28","2026-10-28","no","active - renews in 2 days","Visa ...7378","Google Play subscriptions","yes","$9.99 + tax"],
["Freelancer Plus membership","kelly.f.tatum@gmail.com",9.99,"USD","monthly",9.99,"none (free trial claimed 2026-10-22)","2026-11-22","no","trial ending - converts to paid","unknown","freelancer.com membership settings (downgrade)","yes","Starts billing Nov 22 unless cancelled"],
["Quizlet Plus for teachers","kelly.f.tatum@gmail.com",35.99,"USD","annual",3.00,"~2026-01 (renewal notice 2026-01-16)","~2027-01","yes","active (assumed)","unknown","Quizlet account Settings","yes","Plus applicable taxes"],
["Cloudflare (domain defensestackhq.com)","kelly.f.tatum@gmail.com",10.46,"USD","annual (assumed domain registration)",0.87,"2026-10-15","2027-10-15","yes","active","unknown","dash.cloudflare.com billing / registrar auto-renew","yes","Invoice IN-83993740 same day as domain registration"],
["Microsoft 365","kelly.f.tatum@gmail.com","unknown","USD","unknown","unknown","unknown","unknown","","active (subscriber notice 2026-10-13)","unknown","account.microsoft.com/services","no","No receipt in email; amount unknown"],
["CCleaner Professional for Windows","kelly.f.tatum@gmail.com","unknown","USD","annual",'unknown',"unknown","2027-01-22 (expiry)","no","active, auto-renew status unknown","unknown","CCleaner account / support form","no","Renewal upsell emails only"],
["Costco membership","kelly.f.tatum@gmail.com","unknown","USD","annual","unknown","unknown","expiring soon (date not stated)","","expiring - auto-renew changed/cancelled 2026-10-01","unknown","costco.com > Membership > Auto Renew","no","Possible annual renewal within 30 days"],
["Eyezy Premium","kelly.f.tatum@gmail.com",95.91,"USD","annual",7.99,"2026-10-20","expires 2027-10-21","no","auto-renew OFF; refund requested 2026-10-26","Visa ...3536 (statement: softctrl.app)","support@eyezy.com (ticket 10785616)","no","Kelly requested full refund"],
["McAfee+ Premium Individual","kelly.f.tatum@gmail.com",149.99,"USD","annual",12.50,"unknown (~2026-09)","would have been 2027-08-14","no","auto-renew OFF (2026-09-09)","unknown","McAfee account","no","Current price per email"],
["HeyGen (Google Play)","kelly.f.tatum@gmail.com","unknown","USD","monthly?","unknown","2026-09-30 (order)","ends 2026-10-30","no","cancelled - access ends Oct 30","unknown","already cancelled","no",""],
["Spokeo","kelly.f.tatum@gmail.com","unknown","USD","unknown","unknown","unknown","n/a","","cancelled 2026-10-20","unknown","n/a","no",""],
["LawDepot","kelly.f.tatum@gmail.com","unknown","USD","unknown","unknown","none (free trial)","n/a","","cancelled 2026-05-14","unknown","n/a","no",""],
["Buffer (trial)","kelly@bec1.com","unknown","USD","unknown","unknown","none","trial ends ~2026-10-27","yes","trial ending -> drops to Free unless upgraded","unknown","Buffer settings","no","No auto-charge stated"],
["Crustdata (trial)","kelly.f.tatum@gmail.com","unknown","USD","unknown","unknown","none","trial ends ~2026-10-29","yes","trial ending","unknown","app.crustdata.com","no","No auto-charge stated"],
["Airtable / Zapier / Jira / Google Cloud trials","kelly.f.tatum@gmail.com","0","USD","n/a","0","none","n/a","","trials ended or free","n/a","n/a","no","Airtable & Zapier trials ended; Jira trial and Google Cloud free trial active, no charges seen"],
]
rows=[dict(zip(F,r)) for r in R]
rows.sort(key=lambda r: -(r["monthly_equiv"] if isinstance(r["monthly_equiv"],(int,float)) else -1))
with open("subscriptions.csv","w",newline="") as f:
  w=csv.DictWriter(f,F); w.writeheader(); w.writerows(rows)
tot=sum(r["monthly_equiv"] for r in rows if r["counted_in_total"]=="yes")
json.dump({"generated":"2026-10-26","monthly_total_est":round(tot,2),"annual_total_est":round(tot*12,2),"subscriptions":rows},open("subscriptions.json","w"),indent=2)
print(round(tot,2),round(tot*12,2))
