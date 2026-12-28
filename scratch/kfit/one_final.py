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
ws=wb.create_sheet('Serial Detail',1)
H=['Model','Row Type','Serial','In RIMSS','RIMSS Location','WGID','In Tracker','Tracker Location','Date In',"Days We've Had It",'OO Store','OO Qty','Order / SO #','Dealer PO #','Expected Delivery','OO Status','Summary / Note']
ws.append(H)
for c in ws[1]: c.font=F(bold=True,color='FFFFFF');c.fill=navy;c.border=B;c.alignment=Alignment(horizontal='center',vertical='center',wrap_text=True)
ws.row_dimensions[1].height=30
crow={cmp.cell(r,1).value:r for r in range(4,cmp.max_row+1)}
def put(vals,fill=None,bold=False,hdr=False):
    ws.append(vals);r=ws.max_row
    for c in ws[r]:
        c.border=B;c.font=F(bold=bold or c.column==1,color='FFFFFF' if hdr else None)
        c.alignment=Alignment(horizontal='left' if c.column in(1,2,3,13,14,16,17) else 'center',vertical='top',wrap_text=c.column==17)
        if fill: c.fill=fill
        if c.column in(9,15) and c.value: c.number_format='mm/dd/yyyy'
    return r
nser=0
for item,ki,ko,pg,note in K:
    r=crow[item];row=[cmp.cell(r,c).value for c in range(1,17)];bad=row[15]!='Agree'
    e=[x for x in EQ if match(item,x['Model'])];o=[x for x in OO if match(item,x['Part # / Model'])];rm=[x for x in RM if match(item,x['Model']) and str(x.get('New Used') or '')!='Used']
    q=lambda v:'' if z(v) is None else v
    summ='K-Fit OH %s / OO %s | RIMSS OH %s | Tracker OH %s / OO %s | %s'%(q(row[1]),q(row[2]),q(row[3]),q(row[7]),q(row[11]),row[15])
    if item.startswith('M5-'): summ+=" | Note: tracker units listed only as 'M5' can't be split between M5-91 and M5-111, so they appear under both M5-91 Cab and M5-111 Cab."
    hr=put([item,'Model Summary']+[None]*14+[summ],fill=pink if bad else navy,bold=True,hdr=not bad)
    a=cmp.cell(r,1);from openpyxl.worksheet.hyperlink import Hyperlink as HL;a.hyperlink=HL(ref=a.coordinate,location="'Serial Detail'!A%d"%hr);a.font=Font(name='Calibri',size=10,bold=True,color='0563C1',underline='single')
    S={}
    for x in rm:
        k=N(x['Serial Number'])
        if k in S: k=k+'#'+str(x['Wholegood Id'])
        S.setdefault(k,{})['r']=x
    for x in e:
        k=N(x['Serial #']) or 'NOSER-'+x['Record ID']
        dn=None
        if 't' in S.get(k,{}): k=k+'#'+x['Record ID'];dn='serial entered more than once in the tracker'
        S.setdefault(k,{})['t']=x
        if dn: S[k]['dn']=dn;[v.__setitem__('dn',dn) for kk,v in S.items() if kk==k.split('#')[0]]
    for k,v in sorted(S.items(),key=lambda kv:(rl(kv[1]['t']['Location']) if 't' in kv[1] else rl(kv[1]['r']['Company Location']),kv[0])):
        r_,t=v.get('r'),v.get('t')
        rloc=rl(r_['Company Location']) if r_ else None;tloc=t['Location'] if t else None
        di=d(t['Date-In']) if t else None
        if di is None and r_: di=d(r_.get('Arrival Date'))
        days=(TODAY-di).days if di else None
        wg=(r_ and r_['Wholegood Id']) or (t and t.get('WGID (RIMSS)'))
        nt=['RIMSS only'] if not t else ['Tracker only'] if not r_ else ['Location differs'] if rloc!=tloc else []
        if t and not N(t['Serial #']): nt.append('no serial in tracker ('+t['Record ID']+')')
        if v.get('dn'): nt.append(v['dn'])
        ser=(t and t['Serial #']) or (r_ and r_['Serial Number'])
        put([item,'Serial',ser,'Yes' if r_ else None,rloc,wg,'Yes' if t else None,tloc,di,z(days)]+[None]*6+['; '.join(nt) or None],fill=pink if nt else None);nser+=1
    for x in sorted(o,key=lambda x:(str(x['Location']),str(x['Delivery Date']))):
        put([item,'Tracker On Order',x['Serial (raw)'] or None]+[None]*7+[x['Location'],z(x['Qty']),x['SO #'],x['Dealer PO#'],d(x['Delivery Date']),x['Derived Status'],None])
    ws.append([])
for i,w in enumerate([16,15,22,9,13,9,9,13,11,10,11,8,13,13,12,22,60],1): ws.column_dimensions[L_(i)].width=w
ws.freeze_panes='A2';ws.auto_filter.ref='A1:Q%d'%ws.max_row
wb.save(f);print(wb.sheetnames,ws.max_row,nser)
