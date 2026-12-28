import csv,json,html
R=list(csv.DictReader(open('claims.csv',encoding='utf-8-sig')))
E=json.load(open('eobs.json'))
eob={f.split('_')[1][:-4]:v for f,v in E.items()}
G,A,Rd='green','amber','red'
ph={ # claim: (color, reason, action, member$, plan$)
'137432251':(Rd,'4th fill of the same $156.00 drug in 8 days (10/14, 10/19, 10/20, 10/21), identical pricing.','Call pharmacy: confirm whether this was dispensed; ask for reversal & copay refund',10,139.47),
'137144295':(Rd,'3rd identical $156.00 fill within 6 days of the 10/14 fill.','Call pharmacy: confirm/reverse duplicate',10,139.47),
'136913463':(Rd,'2nd identical $156.00 fill 5 days after 10/14; too soon for a refill of the same drug.','Call pharmacy: confirm/reverse duplicate',10,139.47),
'135392019':(G,'First $156.00 fill in the 10/14–10/21 cluster (treated as the legitimate one).','Keep; confirm drug name with pharmacy',0,0),
'135758375':(Rd,'Identical $84.60 fill one day after the 10/14 fill.','Call pharmacy: confirm/reverse duplicate',10,71.24),
'135383939':(G,'First $84.60 fill (10/14).','None',0,0),
'131765647':(Rd,'Alexander: identical $7.00 fill one day after 10/2 fill.','Call pharmacy: confirm/reverse duplicate',5.25,0),
'131767107':(Rd,'Alexander: identical $59.46 fill one day after 10/2 fill.','Call pharmacy: confirm/reverse duplicate',10,21.55),
'131691239':(G,'Alexander first $7.00 fill (10/2).','None',0,0),
'131692839':(G,'Alexander first $59.46 fill (10/2).','None',0,0),
'112708723':(Rd,'EXACT duplicate: same day (8/5), same $14.00 billed/discount/copay as claim 112582971.','Call pharmacy: reverse duplicate, refund $9.05',9.05,0),
'112704031':(Rd,'EXACT duplicate: same day (8/5), same $14.18 billed/discount/copay as claim 112583431.','Call pharmacy: reverse duplicate, refund $9.05',9.05,0),
'112582971':(A,'One of 4 small fills on 8/5 ($14.00/$14.18 twice each); original of an exact duplicate pair.','Verify with pharmacy which fills were dispensed',0,0),
'112583431':(A,'One of 4 small fills on 8/5; original of an exact duplicate pair.','Verify with pharmacy',0,0),
'91693703':(A,'$1,361.95 drug filled 5/28 AND 5/29 — this paired pattern repeats every month (6/24–25, 7/25–26). Could be two strengths/pens, or a recurring double fill.','Call pharmacy: ask what each fill was; if same drug, reverse',10,19.90),
'99615791':(A,'Second $1,361.95 fill one day after 6/24 (monthly pair pattern).','Call pharmacy: verify',10,21.03),
'109384687':(A,'Second $1,361.95 fill one day after 7/25 (monthly pair pattern).','Call pharmacy: verify',10,25.53),
'113511255':(A,'$52.00 drug filled 7/31, 8/3 and 8/7 — three fills in 8 days.','Call pharmacy: verify',10,42.00),
'113514259':(A,'Third $52.00 fill in 8 days (7/31, 8/3, 8/7).','Call pharmacy: verify',10,42.00),
'112075051':(A,'$28.20 drug filled 8/2 and again 8/3.','Call pharmacy: verify',10,18.20),
'137377283':(A,'Two near-identical fills on 10/21 ($28.00 and $28.36, both $10 copay), 23 days after a $28.00 fill on 9/28. May be two different drugs or a duplicate.','Call pharmacy: verify both fills',10,9.05),
'132675383':(A,'Large $4,085.85 billed (plan allowed only ~$78; you paid $10). Single fill, no duplicate found, but confirm drug and that it was picked up.','Verify with pharmacy; watch for a repeat',0,0),
}
med={ # (claim,line#)
('269F21778800','1'):(G,'Preventive physical (99395) paid at 100%, $0 to you — correct for preventive care.','None',0),
('269F21778800','2'):(A,'99213-25 (sick visit) billed the same day as the preventive physical, which cost you a $25 copay. Allowed only if a separate problem was addressed.','Ask provider for itemized bill & visit notes; if nothing separate was treated, dispute the -25 visit',25),
('269F28499400','1'):(G,'In-network prolactin lab, plan paid, $0 to you.','None',0),
('269F46639200','1'):(G,'In-network metabolic panel, $0 to you.','None',0),
('269F46639200','2'):(G,'In-network CBC, $0 to you.','None',0),
('269I26518200','1'):(G,'Blood draw (36415) denied (code e27) but provider wrote it off; $0 to you.','None — make sure the provider does not bill you $10',0),
('269H10008900','1'):(G,'Diagnostic mammogram (professional), $0 to you.','None',0),
('269H10008900','2'):(G,'3D tomosynthesis add-on, $0 to you. (Description says "screen" on a diagnostic visit — harmless to you.)','None',0),
('269H10008900','3'):(G,'Limited breast ultrasound, $0 to you.','None',0),
('269H28523300','1'):(G,'Facility mammography fee, allowed $339 of $919, $0 to you.','None',0),
('269H28523300','2'):(G,'Second facility mammography line (tomosynthesis portion likely), $0 to you.','Needs itemized bill / verify only if billed separately',0),
('269H28523300','3'):(G,'Facility ultrasound, $0 to you.','None',0),
('269H77439000','1'):(A,'99205 = highest-level new-patient visit; GC = resident involved. $45 copay. Level can\'t be verified from an EOB.','Needs itemized bill / verify: request visit notes; dispute level if visit was simple',45),
('269I37604000','1'):(G,'Pulmonary function testing, $0 to you.','None',0),
('269I37604000','2'):(G,'Second PFT line (different amount, likely separate test), $0 to you.','Needs itemized bill / verify (no cost to you)',0),
('269I37604000','3'):(G,'Hospital clinic fee, $0 to you.','None',0),
('269H56353501','1'):(G,'CBC marked Y9Q (incidental) — correctly $0 to you.','None',0),
('269I11385101','1'):(Rd,'Prolactin at out-of-network Rocky Mtn Labs denied (ZAY). Same test was done in-network at Labcorp on 5/4 for $15.50. Likely sent out by your in-network doctor.','Appeal: lab was chosen by in-network ordering provider; ask provider to bill as in-network or rebill via in-network lab',29.07),
('269M12092300','1'):(Rd,'Telehealth therapy/med visit (99214-GT) denied: Victoria E Jacobs not on mental-health panel (ZCB). Billed $418.63 is very high for a 99214.','Appeal (ask for network-gap / single-case agreement, or confirm she is in-network); otherwise negotiate cash rate',418.63),
('269K03843600','1'):(Rd,'Same as 10/6: nonpanel mental-health denial (ZCB), $418.63.','Appeal with 10/6 claim; negotiate',418.63),
('269L63325600','1'):(A,'99214 moderate-complexity visit for Alexander, $25 copay. Level can\'t be verified from an EOB.','Needs itemized bill / verify',25),
('269L63325600','2'):(A,'96127 screening questionnaire, plan paid $6.84, $0 to you.','Verify: two units OK only if two different screening tools were used',0),
('269L63325600','3'):(A,'96127 billed again with modifier 59 — possible unbundling. $0 to you; plan paid $6.84.','Ask provider which instrument; report if duplicate (no cost to you)',0),
}
for c in ['269H56353501','269I10443601']:
  for l in eob[c]['lines']:
    if l['rem'] in('ZAY','ZCH'):
      who='Jason' if c=='269I10443601' else 'Kelly'
      med[(c,l['n'])]=(Rd,f'{who}: out-of-network Rocky Mtn Labs lab denied ({l["rem"]}{" — preventive lab" if l["rem"]=="ZCH" else ""}). Claim carries Y31 (corrected claim). Blood was likely drawn by an in-network provider and sent out.','Appeal: ordering provider was in-network / lab choice not yours; request No Surprises Act review; ask lab to rebill',float(l['nums'][-1]))
    elif c=='269I10443601':
      med[(c,l['n'])]=(G,'Marked Y9Q (incidental) — $0 to you, and confirmed NOT included in the $370.36 (414.65 − 44.29 = 370.36).','Make sure the lab\'s bill also excludes it',0)
rows=[];cnt={G:0,A:0,Rd:0};tot={G:0,A:0,Rd:0};plan_at=0
def fm(x):return f'${float(x):,.2f}'
for r in R:
  c=r['ClaimNumber']
  base=[r['Date'],r['Member'].split()[0],r['Type'],c,r['Provider'],fm(r['BilledAmount']),fm(-float(r['PlanPaid'] or 0)),fm(r['YouPay'])]
  if r['Type']=='Pharmacy':
    col,why,act,m,p=ph.get(c,(G,'Single fill, standard $10 (or less) copay; no duplicate within the refill window.','None',0,0))
    cnt[col]+=1;tot[col]+=m;plan_at+=p
    rows.append(('claim',col,base,why,act,m))
  else:
    e=eob[c];rows.append(('claim','hdr',base,f"{r['Status']} — EOB total you owe {fm(e['tot'][-1] if float(e['tot'][-1]) else r['YouPay'])}",'',None))
    for l in e['lines']:
      col,why,act,m=med[(c,l['n'])];cnt[col]+=1;tot[col]+=m
      rows.append(('line',col,['','','  line '+l['n'],l['code'],l['desc'].title()[:45],fm(l['nums'][0]),fm(l['nums'][2]),fm(l['nums'][-1] if col!=A else m)],why+(f' [{l["rem"]}]' if l['rem'] else ''),act,m))
json.dump(dict(cnt=cnt,tot=tot,plan=plan_at),open('summary.json','w'))
def page(dark):
  C=dict(bg='#0f1220',fg='#e6e8f0',card='#1a1f35',bd='#2d3456',red='#ff5c6c',amber='#ffb547',green='#3ddc97',redbg='#3a1620',amberbg='#3a2c12',greenbg='#123326',hdr='#252b48') if dark else dict(bg='#fff',fg='#111',card='#f4f5f9',bd='#ccd',red='#c62828',amber='#b26a00',green='#1b7f4b',redbg='#fde3e5',amberbg='#fff1d6',greenbg='#e2f5ea',hdr='#e6e8f0')
  s=f"""<html><head><meta charset=utf-8><title>SelectHealth 2026 Claims Audit</title><style>
  @page{{size:letter landscape;margin:.4in}} body{{background:{C['bg']};color:{C['fg']};font-family:Helvetica,Arial,sans-serif;font-size:{'14px' if dark else '8.5pt'};margin:{'24px' if dark else '0'}}}
  h1{{margin:0 0 4px}} .cards{{display:flex;gap:12px;flex-wrap:wrap;margin:14px 0}} .card{{background:{C['card']};border:1px solid {C['bd']};border-radius:10px;padding:10px 16px;min-width:150px}}
  .big{{font-size:1.8em;font-weight:bold}} .red{{color:{C['red']}}} .amber{{color:{C['amber']}}} .green{{color:{C['green']}}}
  table{{border-collapse:collapse;width:100%}} th{{background:{C['hdr']};text-align:left;padding:5px}} td{{padding:4px 5px;border-bottom:1px solid {C['bd']};vertical-align:top}}
  tr.red td:first-child{{border-left:5px solid {C['red']}}} tr.red{{background:{C['redbg']}}} tr.amber td:first-child{{border-left:5px solid {C['amber']}}} tr.amber{{background:{C['amberbg']}}}
  tr.green td:first-child{{border-left:5px solid {C['green']}}} tr.green{{background:{C['greenbg']}}} tr.hdr{{background:{C['card']};font-weight:bold}} tr{{page-break-inside:avoid}}
  .tag{{font-weight:bold;font-size:.8em;padding:1px 6px;border-radius:6px}} li{{margin:3px 0}}</style></head><body>
  <h1>SelectHealth 2026 Claims Audit — Ferguson Family</h1><div>Plan: Select Health Value · Deductible $1,000 ($0 met) · OOP max $6,000 ($405.20 met) · 67 claims (14 medical EOBs, 53 pharmacy) · Prepared Oct 23, 2026. Source: SelectHealth claims export + EOB PDFs. No provider itemized bills were available.</div>
  <div class=cards><div class=card>Total member $ at stake<div class=big>{fm(tot[Rd]+tot[A])}</div>{fm(tot[Rd])} disputed (red) + {fm(tot[A])} to verify (amber)</div>
  <div class=card>Plan $ on suspect pharmacy fills<div class=big>{fm(plan_at)}</div>insurer money; not your cost</div>
  <div class=card><span class=red>● Red</span><div class="big red">{cnt[Rd]}</div>likely error / dispute</div><div class=card><span class=amber>● Amber</span><div class="big amber">{cnt[A]}</div>question / verify</div><div class=card><span class=green>● Green</span><div class="big green">{cnt[G]}</div>looks fine</div></div>
  <h2>Top findings</h2><ol>
  <li class=red><b>Victoria E Jacobs mental-health denials — $837.26</b> (7/13 & 10/6, 99214-GT, ZCB nonpanel). Appeal for network-gap/single-case agreement; confirm her network status; $418.63 per visit is high — negotiate if appeal fails.</li>
  <li class=red><b>Rocky Mountain Laboratories out-of-network lab denials — $595.55</b> (Jason 7/11 $370.36; Kelly 6/30 $196.12; Kelly 7/13 $29.07). Corrected claims (Y31). Likely sent out by an in-network doctor — appeal and ask the ordering office/lab to rebill. Jason's three Y9Q lines ($44.29) are correctly excluded from his $370.36.</li>
  <li class=red><b>Duplicate pharmacy fills — $73.35 your copays, $511.20 plan paid</b>: $156.00 drug ×4 in 8 days (10/14–10/21), $84.60 ×2 (10/14–15), Alexander's matching pairs 10/2–10/3, and two exact same-day duplicates on 8/5.</li>
  <li class=amber><b>Possible upcoding — $95 in copays</b>: 99213-25 billed with 99395 preventive on 5/4 ($25), 99205 top-level new patient on 6/26 ($45), Alexander 99214 on 10/2 ($25). Needs visit notes / itemized bill.</li>
  <li class=amber><b>Recurring paired fills — $70 copays</b>: $1,361.95 drug filled two days in a row each month (May, June, July), $52.00 drug ×3 in 8 days (7/31–8/7), $28.20 on 8/2 & 8/3, two ~$28 fills on 10/21. Plus 96127 billed twice (one with -59) for Alexander ($0 to you).</li></ol>
  <p><b>Plan-rule check:</b> Copays on the EOBs ($25 PCP, $45 specialist, $0 preventive/labs/imaging in-network) apply no deductible, and pharmacy copays look like they count toward OOP (Kelly's OOP accrual moved from $25 to $216.05 with no new medical copays). Denied out-of-network amounts are correctly <i>not</i> counted toward OOP. Latest EOB shows family OOP $385.20 vs. $405.20 you were told — the $20 gap is consistent with later pharmacy copays (e.g., Alexander 10/3) — verify on portal.</p>
  <h2>Every claim and line</h2><table><tr><th>Date</th><th>Member</th><th>Type/Line</th><th>Claim/Code</th><th>Provider/Service</th><th>Billed</th><th>Plan paid</th><th>You pay</th><th>Flag</th><th>Why</th><th>Recommended action</th></tr>"""
  for kind,col,b,why,act,m in rows:
    tag='' if col=='hdr' else f"<span class='tag {col}'>{col.upper()}</span>"
    s+=f"<tr class={col}>"+''.join(f'<td>{html.escape(str(x))}</td>' for x in b)+f"<td>{tag}</td><td>{html.escape(why)}</td><td>{html.escape(act)}</td></tr>"
  return s+"</table><p style='font-size:.85em'>Amounts at stake are what you could save if the item is reversed. Anything that can't be confirmed from EOB/claim data is marked 'needs itemized bill / verify'. Nothing has been sent to any provider or pharmacy.</p></body></html>"
open('audit_report.html','w').write(page(True));open('audit_report_print.html','w').write(page(False))
print(cnt,tot,plan_at)
