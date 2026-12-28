import json,re,csv,datetime
fs="3d91a590-916f-45d8-ae90-61b8f562a098 fc3fbbb7-bf53-49d7-a508-79cc6b689e3c fb4149f5-29cb-4e83-bbcb-80904dc5c2c8 78b96503-1a8f-40f3-8452-ae3185547fb5 f15d5b3b-38f2-4dc2-9539-9809749c4618 e5d85d20-3b10-4905-ac0e-1fc89420e09b 184623c8-a661-4ae3-b43d-b7690b892b99 21f26a9f-f7ba-4133-b1e7-e71ad9eaed6b".split()
seen={};
for f in fs:
    r=json.JSONDecoder().raw_decode(open(f+'.txt').read())[0]['result']
    for c in r['cards']: seen.setdefault(c['n'],c)

OV={
'114-9127705-6967448':[('dntt Cute Chicken Shoe Charms for Clogs, 12-Piece PVC Set','1','$4.99')],
'113-3534208-2400267':[('TOCOL for Samsung Galaxy S25 Plus Privacy Screen Protector (2 Pack)','1','$15.99')],
'114-4603941-3623449':[('PROOF: Blame it on Cody!!!: The Great Bike Escape','2','$6.00')],
'113-8532568-4602637':[('Yiyiring 1 Gallon Plastic Betta Fish Bowl with 6 Pcs Artificial Plants and 500g Decorative Gravel','1','$27.99')],
'111-8230814-7810619':[('Sonoma Syrup Co. Vanilla Bean Infused Simple Syrup 25.4 fl oz','1','$28.95')],
'113-4413674-1322624':[('API TAP WATER CONDITIONER Aquarium Water Conditioner 4-Ounce Bottle','1','$4.78')],
'113-5834000-6893036':[('3pcs Guard Your ID Stamp Roller with 3pcs Refill Inks','1','$9.59')],
'113-5120221-3056225':[('Tanning Drops to Drink for Face & Body - Natural Sunless Tanning Drops','1','$15.99')],
'113-8550246-4184257':[('HIQILI Lemon Eucalyptus Oil 3.38 Fl Oz','1','$9.99')],
'113-3684845-3777035':[('BunnyLulu Original Keychain with Gift Tin - Handmade Plush Bag Charm (Richlulu)','1','$16.99')],
'113-0340730-4228201':[("REESE'S Milk Chocolate Peanut Butter Egg, Easter Candy Gift Box, 6 oz",'1','$6.74')],
'113-8426196-2824257':[('Infusion Pro Fruit Infuser Water Bottle with Straw Lid (32 oz)','1','$26.99')],
'113-9793684-1405008':[('KUVETO Dog Ramp for Bed or Couch, Wooden Pet Ramp 60" Long, Mahogany','1','$148.95')],
'113-6879132-9524211':[('Sumo Citrus (Whole Foods; 2.99 lb, line total)','4','$9.84'),('Osage Gardens, Herb Mint Organic, 3 Ounce (line total)','3','$17.97')],
}
price=re.compile(r'^\$[\d,]+\.\d\d$')
rows=[];bad=[];months={}
for n,c in seen.items():
    d=datetime.datetime.strptime(c['d'],'%B %d, %Y').date()
    if d.year!=2026 or d>datetime.date(2026,11,24): continue
    months[d.month]=months.get(d.month,0)+1
    fl=[x for x in c['flags'] if not x.startswith(('Why is','View return','When will','A refund will','Your return is','Return items','Ordered on','View return'))]
    fl=[x for x in fl if not x.startswith(('Return window','Return or replace','Your order was','Return and product'))]
    note='; '.join(dict.fromkeys(fl))
    if 'Haul' in ' '.join(c['flags']): note=(note+'; Ordered on Amazon Haul').strip('; ')
    inv=c.get('inv','')
    L=[x.strip() for x in inv.split('\n') if x.strip()]
    tot=c['t'] if price.match(c['t'] or '') else ''
    if n in OV:
        if n=='113-6879132-9524211': tot='$33.65'; note='Whole Foods Market delivery order (7 items total; 2 line items captured)'
        else: note='Cancelled - not charged (order total not shown)'
        for t,q,p in OV[n]: rows.append([c['d'],n,tot,t,q,p,note])
        continue
    if not L or 'err' in c:
        bad.append(n); rows.append([c['d'],n,tot,'(invoice unavailable)','','',note]); continue
    # items: find "Sold by:" lines; title is line before (skip qty line)
    items=[]
    for i,x in enumerate(L):
        if x.startswith('Sold by:'):
            title=L[i-1]; qty='1'
            if i>=2 and re.fullmatch(r'\d+',L[i-2]): qty=L[i-2]
            # price: following price lines
            j=i+1;pr=[]
            while j<len(L) and not L[j].startswith('Sold by') :
                if price.match(L[j]): pr.append(L[j])
                elif pr: break
                elif j>i+6: break
                j+=1
            items.append([title,qty,pr[0] if pr else ''])
    if not items: rows.append([c['d'],n,tot,'(no items parsed)','','',note]); bad.append(n)
    for t,q,p in items: rows.append([c['d'],n,tot,t,q,p,note])
rows.sort(key=lambda r:datetime.datetime.strptime(r[0],'%B %d, %Y'),reverse=True)
w=csv.writer(open('/workspace/shopping/amazon_orders_2026.csv','w',newline=''))
w.writerow('order_date order_number order_total item_name item_qty item_price status_note'.split())
for r in rows:
    r[0]=datetime.datetime.strptime(r[0],'%B %d, %Y').strftime('%Y-%m-%d'); w.writerow(r)
print(len(seen),len(rows),sorted(months.items()),bad)
print(min(r[0] for r in rows),max(r[0] for r in rows))
print(sum(1 for r in rows if r[6]),set(r[6] for r in rows if r[6]))
