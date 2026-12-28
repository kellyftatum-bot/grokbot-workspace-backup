import openpyxl,csv,re,json
wb=openpyxl.load_workbook('live_sheet_2026-12-07.xlsx',data_only=True)
def s(v):
    if v is None: return ''
    if isinstance(v,float) and v.is_integer(): v=int(v)
    return str(v).strip()
eq=[]
for t,store in [('Sandy Equipment','Sandy'),('Springville Equipment','Springville'),('St. George Equipment','St. George')]:
    ws=wb[t]
    for i,r in enumerate(ws.iter_rows(min_row=2,values_only=True),2):
        r=list(r)+[None]*24
        if r[18]=='Model Group': continue
        if not any(s(v) for v in r[:12]): continue
        eq.append(dict(tab=t,store=store,row=i,inv=s(r[0]),status=s(r[1]),model=s(r[2]),serial=s(r[3]),branch=s(r[4]),loc=s(r[5]),wg=s(r[6]),cust=s(r[8]),notes=s(r[9]),sg=s(r[13]),rt=s(r[18])))
lo=[]
for t,store in [('Sandy Loose Attachments','Sandy'),('Springville Loose Attachments','Springville'),('St. George Loose Attachments','St. George')]:
    ws=wb[t]
    for i,r in enumerate(ws.iter_rows(min_row=2,values_only=True),2):
        r=list(r)+[None]*21
        if not any(s(v) for v in r[:12]): continue
        lo.append(dict(tab=t,store=store,row=i,inv=s(r[0]),part=s(r[1]),desc=s(r[2]),serial=s(r[3]),qty=s(r[4]),branch=s(r[5]),loc=s(r[6]),fits=s(r[7]),status=s(r[10]),sg=s(r[11]),notes=s(r[14]),rt=s(r[16])))
sold=[]
ws=wb['Sold Sheet ']
for i,r in enumerate(ws.iter_rows(min_row=1,values_only=True),1):
    r=list(r)+[None]*35
    if not any(s(v) for v in r[:10]): continue
    sold.append(dict(tab='Sold Sheet',row=i,vals=[s(v) for v in r[:12]]))
used=[]
ws=wb['Used Equipment']
for i,r in enumerate(ws.iter_rows(min_row=1,values_only=True),1):
    r=list(r)+[None]*28
    if not any(s(v) for v in r[:9]): continue
    used.append(dict(tab='Used Equipment',row=i,vals=[s(v) for v in r[:9]]))
json.dump(dict(eq=eq,lo=lo,sold=sold,used=used),open('ours.json','w'),indent=0)
print(len(eq),len(lo),len(sold),len(used))
