import csv,re,json
def norm(s): return re.sub(r'[^A-Z0-9]','',str(s).upper())
data=json.load(open('classified_hits.json'))
loose={t:list(csv.reader(open(f))) for t,f in [('Sandy Loose Attachments','tab_Sandy_Loose_Attachments.csv'),('Springville Loose Attachments','tab_Springville_Loose_Attachments.csv'),('St. George Loose Attachments','tab_St__George_Loose_Attachments.csv')]}
eq={t:list(csv.reader(open(f))) for t,f in [('Sandy Equipment','tab_Sandy_Equipment.csv'),('Springville Equipment','tab_Springville_Equipment.csv'),('St. George Equipment','tab_St__George_Equipment.csv')]}
for it,hits in data:
    if hits: continue
    m=norm(it['model'])
    print(f"#{it['n']} {it['loc']} {it['sales_status']} model={it['model']} ser={it['serial']} stk={it['stock']}")
    if not m: 
        m=norm(it['serial']).split('-')[0] if '-' in it['serial'] else ''
    # search model in loose part col and equipment attachments
    found=0
    for t,rows in loose.items():
        for r in rows[1:]:
            txt=norm(r[3]+' '+r[4]+' '+r[5])
            if m and len(m)>=4 and m in txt:
                print(f"    {t} r{r[0]}: status='{r[2]}' part='{r[3]}' desc='{r[4][:30]}' ser='{r[5]}' qty='{r[6]}' branch='{r[7]}' type='{r[17]}'")
                found+=1
    for t,rows in eq.items():
        for r in rows[1:]:
            if m and len(m)>=4 and (m==norm(r[3]) or m in norm(r[9])):
                print(f"    {t} r{r[0]}: status='{r[2]}' model='{r[3]}' ser='{r[6]}' att='{r[9][:80]}'")
                found+=1
    if not found: print('    (no model match)')
