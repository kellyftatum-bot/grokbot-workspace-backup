import csv
R=list(csv.DictReader(open('results.csv')))
L=[]
L.append("# Delivered-but-missing items: Wholegoods sheet check (2026-12-16)\n")
L.append("Read-only check. Nothing in the sheet or any script was changed. Sheet data comes from an export taken 2026-12-16 (sheet_snapshot_2026-12-16.xlsx).\n")
L.append("## What the document is\n")
L.append("A 45-page scan of Werk-Brau paperwork: 9 order confirmations (74 order lines), shipment packing lists, SAIA/TForce bills of lading and delivery receipts for the February 2026 winter-order shipments, 4 Werk-Brau sales quotes, one BEC customer quote to Luke AFB, a Gmail printout, and a handwritten store split. Pages 15, 17, 39 and 43 are blank. None of the Werk-Brau documents carry item serial numbers. The only serial clues are the handwritten 'part - qty - series start' notes on page 14 (for example 'K7970 - 6 - 3000').\n")
L.append("| Order / doc | Pages | Ship-to | Lines | Notes |\n|---|---|---|---|---|")
for x in [("179653","1-2","Sandy","6","PO JADEN INGLE (customer sale)"),("192119","3","Sandy","2","PO ESP EXC., approx ship 12/22"),("190324","4-6","Springville","12","PO 'SV | ST.G STOCK ORDER', approx ship 11/5"),("190323","7-9","Sandy","13","PO SANDY STOCK ORDER, ship 11/12"),("172446","10-22","Sandy","18","PO WINTER ORDER 2026 #2, handwritten receiving dates 2-13-26 to 3-10-26; packing lists, BOLs"),("193089","23-26","Sandy","4","PO 20-26-153, handwritten 'Luke AFB', 'Skip', ship 12/14"),("178451","28-29","Springville","8","handwritten 'Springville Stock Order', 5-27-26; K7915 and K7405B 'Back Ordered'"),("177076","30-31","St. George","7","PO SPRING ORDER ST. GEORGE 2026"),("171005","32","Sandy","4","PO WINTER ORDER 2026; K7910/K7870 'USE STOCK'"),("SQ-206878","44-45","St. George (per TJ email)","1","quote only: 30in frost ripper, PO ST4")]:
    L.append("| "+" | ".join(x)+" |")
L.append("\nThe quotes SQ-217457, SQ-217471 (Springville and Sandy copies) and the handwritten split on page 42 are planning documents for the fall stock orders, not separate deliveries. SQ-217471 lists K7916-WB x6 on the Sandy copy, but neither stock order 190323 nor 190324 includes K7916.\n")
L.append("## Per-item results\n")
L.append("| # | Order | Part | Qty | Ship-to | Where in the sheet | Category | Best lead |\n|---|---|---|---|---|---|---|---|")
for i,r in enumerate(R,1):
    L.append(f"| {i} | {r['order_or_doc']} | {r['part_model']} | {r['qty']} | {r['ship_to']} | {r['sheet_locations']} | {r['category']} | {r['best_lead']} |")
L.append("\n## Not found / not listed\n")
for s in ["K7967 x3 (winter order 172446): no K7967 unit rows at Sandy, only an Incomplete Row. We Owe rows 10 and 29 show a K7967 owed to DOYLE ELE.",
"K7877 x10 (winter order 172446, highlighted, no received date): no K7877 units at Sandy.",
"WBR16Y3222RC5294AN 30in frost ripper (SQ-206878, PO ST4, ship to St. George): not on any tab.",
"171005 (K7910, K7870, K7402, K7405 at Sandy): order number not in the sheet; no units can be tied to it.",
"192119 (ESP) and 193089 (Luke AFB): still Open on On Order; not on store tabs.",
"Springville K7966 x6 (178451): in the old-layout tab only, missing from the live Springville Loose tab."]:
    L.append("- "+s)
L.append("\n## Questions\n")
for s in ["Which order or shipment does 'show delivered' refer to? The packet covers orders from December 2025 through November 2026.",
"Are the Springville rows added 2026-12-10 (K7910, K7917, K7918, K7922, K7474, K7875, K7872, K7870, K7427, K7874, K7978, K7937) the fall stock order 190324? If yes, the St. George share of that order may still be at Springville, since St. George has no matching new rows.",
"Are the Sandy rows first counted 2026-11-18 the Sandy stock order 190323?",
"Should Springville K7966 units (old-layout rows 14-19) be back on the live Springville Loose tab?",
"Were the Luke AFB (193089) and ESP (192119) items delivered? On Order still shows them Open."]:
    L.append("- "+s)
open('RESULTS.md','w').write("\n".join(L)+"\n")
print(len(R))
