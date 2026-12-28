import sys,datetime as dt,collections,re,openpyxl
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
sys.argv=['x','/workspace/scratch/rimss/RIMSS_2026-10-21.xlsx','/workspace/inventory/BEC_Inventory_Tracker.xlsx','/tmp/v3out.xlsx']
G={'__name__':'__main__'};exec(open('/workspace/scratch/rimss/rimss_compare_v3.py').read(),G)
R,T,s=G['R'],G['T'],G['s']
AS=dt.date(2026,10,22)
def rtab(r):
    t=r['_m']
    if t: return 'Attachments' if t['kind']=='Attachment' or (t['kind'].startswith('Sold') and 'Machine' not in t['kind']) else 'Equipment'
    return 'Equipment' if G['rtype'](r).lower().startswith('mach') or 'machine' in G['rtype'](r).lower() else 'Attachments'
rows={'Equipment':[],'Attachments':[]}
def add(tab,pm,ser,r,t,datein,note=''):
    inr,intk=r is not None,t is not None
    rl=r['_loc'] if r else ''; tl=t['loc'] if t else ''
    lm='' if not(inr and intk) else ('Yes' if rl==tl else 'No')
    d=datein or (r['_arr'] if r else None)
    res='RIMSS only' if not intk else 'Tracker only' if not inr else ('Match' if lm=='Yes' else 'Location differs')
    rows[tab].append([pm,ser,'Yes' if inr else 'No',rl,s(r['Wholegood Id']) if r else (t.get('wgid') or '' if t else ''),'Yes' if intk else 'No',tl,lm,d,(AS-d).days if d else None,res+(' ('+note+')' if note else '')])
for t in T:
    if t['kind'].startswith('Sold'): continue
    tab='Attachments' if t['kind']=='Attachment' else 'Equipment'
    ms=[r for r in t['m']]
    units=max(int(t['qty'] or 0),0) if tab=='Attachments' else 1
    for i in range(max(units,len(ms))):
        r=ms[i] if i<len(ms) else None
        tt=t if i<units else None
        if tt is None: add(tab,t['part'] or t['model'],s(r['Serial Number']),r,None,None,'our row lists it but does not count it'); continue
        add(tab,t['part'] or t['model'],(s(r['Serial Number']) if r and not t['ser'] else t['ser']),r,tt,t['datein'])
for r in R:
    t=r['_m']
    if t is None: add(rtab(r),s(r['Model']),s(r['Serial Number']),r,None,None)
    elif t['kind'].startswith('Sold'): add(rtab(r),s(r['Model']),s(r['Serial Number']),r,None,None,'sold on tracker')
KC={'1187506':'Match (Kelly confirmed: one unit at each store; RIMSS lists Sandy only)'}
for x in rows['Attachments']:
    if str(x[1])=='1187506' and x[10]=='Tracker only': x[10]=KC['1187506']
    if str(x[0])=='AP-HD80LC' and str(x[1])=='2381049' and str(x[10]).startswith('RIMSS only'): x[10]='Match (Kelly confirmed: on Sandy SVL97 KBCZ065CTT1G24899, not loose)'
    if x[0]=='K7402' and str(x[1]) in ('K7426-5001','K7426-5002','K7426-5003') and x[10]=='RIMSS only': x[10]='Match (Kelly confirmed: unit is both K7402 and K7426)'
wb=openpyxl.Workbook();wb.remove(wb.active)
H=['Part/Model','Serial Number','In RIMSS','RIMSS Location','WGID','In BEC Tracker','Tracker Location','Locations Match','Date In',"Days We've Had It",'Match Result']
W=[18,22,10,14,10,13,15,13,12,12,40]
NAVY='1F4E78';thin=Side(style='thin',color='BFBFBF');box=Border(left=thin,right=thin,top=thin,bottom=thin)
fills={'RIMSS only':'FCE4D6','Tracker only':'FFF2CC','Location differs':'DDEBF7'}
order={'Match':0,'Location differs':1,'RIMSS only':2,'Tracker only':3}
summ=[]
for tab in ('Equipment','Attachments'):
    ws=wb.create_sheet(tab);ws.append(H)
    L=sorted(rows[tab],key=lambda x:(order[x[10].split(' (')[0]],str(x[0]),str(x[1])))
    for x in L: ws.append(x)
    for i,c in enumerate(ws[1]):
        c.font=Font(name='Calibri',size=10,bold=True,color='FFFFFF');c.fill=PatternFill('solid',fgColor=NAVY);c.alignment=Alignment(horizontal='center',vertical='center',wrap_text=True);c.border=box
        ws.column_dimensions[c.column_letter].width=W[i]
    for row in ws.iter_rows(min_row=2):
        f=fills.get(row[10].value.split(' (')[0])
        for c in row:
            c.font=Font(name='Calibri',size=10);c.border=box;c.alignment=Alignment(horizontal='left' if c.column in (1,2,11) else 'center',vertical='top')
            if f: c.fill=PatternFill('solid',fgColor=f)
        row[8].number_format='mm/dd/yyyy'
    ws.freeze_panes='A2';ws.auto_filter.ref=ws.dimensions;ws.row_dimensions[1].height=30
    summ.append((tab,collections.Counter(x[10].split(' (')[0] for x in L),len(L)))
ws=wb.create_sheet('Summary',0);ws.append(['RIMSS vs BEC Tracker - 10/22/2026 (tracker as uploaded 10/22 3:59 PM MT; RIMSS Wholegood Count 10/20; sold units excluded; days as of 10/22/2026)']);ws.append([])
ws.append(['Tab','Match','Location differs','RIMSS only','Tracker only','Total rows'])
for tab,c,n in summ: ws.append([tab]+[c[k] for k in order]+[n])
ws['A1'].font=Font(name='Calibri',size=14,bold=True,color=NAVY)
for c in ws[3]: c.font=Font(name='Calibri',size=10,bold=True,color='FFFFFF');c.fill=PatternFill('solid',fgColor=NAVY);c.border=box
for r in ws.iter_rows(min_row=4):
    for c in r: c.font=Font(name='Calibri',size=10);c.border=box
for col,w in zip('ABCDEF',(14,10,16,12,13,11)): ws.column_dimensions[col].width=w
wb.save('/tmp/cmp_k7968.xlsx');import pickle;pickle.dump(rows,open('/tmp/rows_k7968.pkl','wb'))
for x in summ: print(x)
print('RIMSS records',len(R),'matched',sum(1 for r in R if r['_m']), 'rimss->sold',sum(1 for r in R if r['_m'] and r['_m']['kind'].startswith('Sold')))
print('notes',collections.Counter(x[10] for t in rows.values() for x in t if '(' in x[10]))
print('nodate',{t:sum(1 for x in L if x[8] is None) for t,L in rows.items()})
