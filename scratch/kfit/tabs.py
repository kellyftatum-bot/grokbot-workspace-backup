import re,openpyxl,datetime as dt
src=open('mk.py').read().split("H=['K-Fit Item'")[0]
exec(src)
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.utils import get_column_letter as L_
f='/workspace/KFit_RIMSS_Tracker_Compare_2026-10-22.xlsx';wb=openpyxl.load_workbook(f);cmp=wb['Compare']
s=Side(style='thin',color='D9D9D9');B=Border(left=s,right=s,top=s,bottom=s)
navy=PatternFill('solid',fgColor='1F4E78');pink=PatternFill('solid',fgColor='FCE4E4');sub=PatternFill('solid',fgColor='DDEBF7')
F=lambda **k:Font(name='Calibri',size=10,**k)
TODAY=dt.date(2026,10,22)
def d(x):
    if isinstance(x,dt.datetime): return x.date()
    if isinstance(x,dt.date): return x
    try: return dt.datetime.strptime(str(x)[:10],'%m/%d/%Y').date()
    except: 
        try: return dt.datetime.strptime(str(x)[:10],'%Y-%m-%d').date()
        except: return None
z=lambda v: None if v in (0,'n/a','N/A') else v
dup=[];used=set();names=[];tot=0;odd=[]
def nm(item):
    n=re.sub(r'[\[\]:*?/\\]','-',item)[:31]
    while n in used or n.lower() in ('compare','notes & gaps'): n=n[:29]+'_2'
    used.add(n);return n
idx=wb.sheetnames.index('Notes & Gaps')
crow={cmp.cell(r,1).value:r for r in range(4,cmp.max_row+1)}
for i,(item,ki,ko,pg,note) in enumerate(K):
    r=crow[item];row=[cmp.cell(r,c).value for c in range(1,17)];bad=row[15]!='Agree'
    e=[x for x in EQ if match(item,x['Model'])];o=[x for x in OO if match(item,x['Part # / Model'])];rm=[x for x in RM if match(item,x['Model']) and str(x.get('New Used') or '')!='Used']
    ws=wb.create_sheet(nm(item),idx+i);names.append(ws.title)
    ws['A1']='← Back to Compare';ws['A1'].hyperlink="#'Compare'!A1";ws['A1'].font=F(color='0563C1',underline='single')
    ws['A2']=item;ws['A2'].font=Font(name='Calibri',size=14,bold=True,color='1F4E78')
    hdr=['','K-Fit On Hand','K-Fit On Order','RIMSS On Hand','Tracker On Hand','Tracker On Order (Stock)','Disagreement']
    vals=['Counts',row[1],row[2],row[3],row[7],row[11],row[15]]
    for c,(h,v) in enumerate(zip(hdr,vals),1):
        a=ws.cell(3,c,h or None);a.font=F(bold=True,color='FFFFFF');a.fill=navy;a.border=B;a.alignment=Alignment(horizontal='center',vertical='center',wrap_text=True)
        b=ws.cell(4,c,z(v));b.font=F(bold=c==1);b.border=B;b.alignment=Alignment(horizontal='left' if c in(1,7) else 'center',vertical='top',wrap_text=True)
        if bad: b.fill=pink
    nr=5
    if item.startswith('M5-'):
        ws.cell(5,1,"Note: tracker units listed only as 'M5' can't be split between M5-91 and M5-111, so they appear on both the M5-91 Cab and M5-111 Cab tabs.").font=F(italic=True);nr=6
    nr+=1
    ws.cell(nr,1,'Serials (RIMSS + Tracker, matched by serial)').font=Font(name='Calibri',size=11,bold=True,color='1F4E78');nr+=1
    H=['Serial','In RIMSS','RIMSS Location','WGID','In Tracker','Tracker Location','Date In',"Days We've Had It",'Note']
    for c,h in enumerate(H,1):
        a=ws.cell(nr,c,h);a.font=F(bold=True,color='FFFFFF');a.fill=navy;a.border=B;a.alignment=Alignment(horizontal='center',vertical='center',wrap_text=True)
    hr=nr;nr+=1
    S={}
    for x in rm:
        k=N(x['Serial Number'])
        if k in S: k=k+'#'+str(x['Wholegood Id'])
        S.setdefault(k,{})['r']=x
    for x in e:
        k=N(x['Serial #']) or 'NOSER-'+x['Record ID']
        if 't' in S.get(k,{}): k=k+'#'+x['Record ID'];dup.append((item,x['Serial #']))
        S.setdefault(k,{})['t']=x
    for k,v in sorted(S.items(),key=lambda kv:(rl(kv[1]['t']['Location']) if 't' in kv[1] else rl(kv[1]['r']['Company Location']),kv[0])):
        r_,t=v.get('r'),v.get('t')
        rloc=rl(r_['Company Location']) if r_ else None;tloc=t['Location'] if t else None
        di=d(t['Date-In']) if t else None
        if di is None and r_: di=d(r_.get('Arrival Date'))
        days=(TODAY-di).days if di else None
        wg=(r_ and r_['Wholegood Id']) or (t and t.get('WGID (RIMSS)'))
        note='RIMSS only' if not t else 'Tracker only' if not r_ else 'Location differs' if rloc!=tloc else None
        if t and not N(t['Serial #']): note=(note+'; ' if note else '')+'no serial in tracker ('+t['Record ID']+')'
        ser=(t and t['Serial #']) or (r_ and r_['Serial Number'])
        vals=[ser,'Yes' if r_ else None,rloc,wg,'Yes' if t else None,tloc,di,z(days),note]
        for c,v2 in enumerate(vals,1):
            a=ws.cell(nr,c,v2);a.font=F();a.border=B;a.alignment=Alignment(horizontal='left' if c in(1,9) else 'center',vertical='top',wrap_text=c==9)
            if c==7 and v2: a.number_format='mm/dd/yyyy'
            if note: a.fill=pink
        nr+=1;tot+=1
    if not S: ws.cell(nr,1,'No serials found in RIMSS or the tracker.').font=F(italic=True);nr+=1
    nr+=1
    ws.cell(nr,1,'Tracker On Order (Stock)').font=Font(name='Calibri',size=11,bold=True,color='1F4E78');nr+=1
    H2=['Store','Model','Qty','Order / SO #','Dealer PO #','Expected Delivery','Serial','Status']
    for c,h in enumerate(H2,1):
        a=ws.cell(nr,c,h);a.font=F(bold=True,color='FFFFFF');a.fill=navy;a.border=B;a.alignment=Alignment(horizontal='center',vertical='center',wrap_text=True)
    nr+=1
    for x in sorted(o,key=lambda x:(str(x['Location']),str(x['Delivery Date']))):
        vals=[x['Location'],x['Part # / Model'],z(x['Qty']),x['SO #'],x['Dealer PO#'],d(x['Delivery Date']),x['Serial (raw)'],x['Derived Status']]
        for c,v2 in enumerate(vals,1):
            a=ws.cell(nr,c,v2);a.font=F();a.border=B;a.alignment=Alignment(horizontal='center' if c in(3,6) else 'left',vertical='top',wrap_text=c==8)
            if c==6 and v2: a.number_format='mm/dd/yyyy'
        nr+=1
    if not o: ws.cell(nr,1,'No tracker on-order lines.').font=F(italic=True)
    for c,w in enumerate([22,13,15,13,12,15,13,13,34],1): ws.column_dimensions[L_(c)].width=w
    ws.row_dimensions[3].height=30;ws.freeze_panes=None
    a=cmp.cell(r,1);a.hyperlink="#'%s'!A1"%ws.title;a.font=Font(name='Calibri',size=10,bold=True,color='0563C1',underline='single')
wb.save(f);print(len(names),tot,dup);print([n for n in names if n!=n.strip()])
print(wb.sheetnames[:3],wb.sheetnames[-2:])
