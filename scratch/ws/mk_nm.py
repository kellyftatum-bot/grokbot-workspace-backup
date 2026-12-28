NM=[]
import openpyxl,json,re,ast,collections
from openpyxl.styles import Font,PatternFill,Border,Side,Alignment
def rn(x):
    k=re.sub(r"[^A-Z0-9]","",str(x or '').upper());return (k.lstrip("0") or k) if k.isdigit() else k
def ralt(raw):
    out,k=set(),rn(raw);k2=re.sub(r"(RENTAL|RETNAL|STG|SPR|SP|SG)$","",k)
    if k2!=k: out.add(k2)
    m=re.match(r"^([A-Z]{1,2}\d{4})[A-Z](\d.*)$",k2)
    if m: out.add(m.group(1)+m.group(2))
    return {x for x in out if len(x)>=6}
def lev(a,b):
    p=list(range(len(b)+1))
    for i,ca in enumerate(a,1):
        c=[i]
        for j,cb in enumerate(b,1): c.append(min(p[j]+1,c[j-1]+1,p[j-1]+(ca!=cb)))
        p=c
    return p[-1]
LM={"Sandy K LLC/Sandy":"Sandy","Sandy K LLC/Springville":"Springville","Sandy K LLC/St George":"St. George"}
R=json.load(open('/workspace/inventory/rimss_models_2026-10-20.json'))['entries']
rx,ra=collections.defaultdict(list),collections.defaultdict(list)
for e in R:
    rx[rn(e['serial'])].append(e)
    for k in ralt(e['serial']): ra[k].append(e)
wb=openpyxl.load_workbook('/workspace/inventory/BEC_Inventory_Tracker.xlsx',read_only=True)
U=[]
for tab,mf,sfs in [('Equipment','Model',['Serial #']),('Used','Model',['Serial #']),('Attachments','Part #',['Serial (parsed)','Serial / ID (raw)'])]:
    rows=list(wb[tab].iter_rows(values_only=True));h=rows[0];ix={n:i for i,n in enumerate(h)}
    for r in rows[1:]:
        if not r[0]: continue
        g=lambda n: r[ix[n]] if n in ix else None
        ser=next((str(g(f)).strip() for f in sfs if g(f) not in (None,'')),'')
        U.append(dict(id=r[0],tab=tab,model=str(g(mf) or ''),ser=ser,loc=g('Location') or ('Used - RIMSS: '+LM.get(g('RIMSS Location'),g('RIMSS Location')) if g('RIMSS Location') else 'Used (no store)'),wgid=g('WGID (RIMSS)') or '',qty=g('Qty Counted'),src=g('Source Tab') or ''))
def hits(u):
    ks={rn(u['ser'])}-{''}
    h=[e for k in ks for e in rx.get(k,[])] or [e for k in ks for e in ra.get(k,[])]
    return list({e['wgid']:e for e in h}.values())
matched={e['wgid'] for u in U for e in hits(u)}
spell=[ast.literal_eval(l.split('serial: ',1)[1]) for l in open('/tmp/b.log') if l.startswith('  serial: ')]
spell=list(dict.fromkeys(spell))
out=[];nos=0
sp_new=collections.defaultdict(list)
for t,l,o,n in spell: sp_new[(t,rn(n))].append((l,o,n))
dup=collections.defaultdict(list)
for u in U:
    if u['ser']: dup[(u['tab']=='Attachments',rn(u['ser']))].append(u)
def row(u,prob,e=None,sug=None):
    out.append([u['id'],u['tab'],u['model'],u['ser'],u['loc'],prob,sug or (e['serial'] if e else ''),LM.get(e['location'],e['location']) if e else '',e['model'] if e else '',e['wgid'] if e else ''])
for u in U:
    if not u['ser']:
        if u['tab']=='Attachments': nos+=1
        else: row(u,'Blank serial')
        continue
    h=hits(u)
    for l,o,n in sp_new.get((u['tab'],rn(u['ser'])),[]):
        if l==u['loc'] or True:
            row(u,'Serial spelling corrected from RIMSS (tracker sheet had: %s)'%o,h[0] if h else None); break
    g=dup[(u['tab']=='Attachments',rn(u['ser']))]
    if len(g)>1: row(u,'Duplicate serial - also on '+', '.join('%s (%s %s)'%(x['id'],x['loc'],x['model']) for x in g if x is not u),h[0] if len(h)==1 else None)
    if h: continue
    k=rn(u['ser']); mm=rn(re.split(r'[ "]',u['model'])[0])
    near=[e for e in R if e['wgid'] not in matched and abs(len(rn(e['serial']))-len(k))<=2 and lev(rn(e['serial']),k)<=2
          and (rn(e['model'])[:len(mm)]==mm or mm[:5]==rn(e['model'])[:5]) and (LM.get(e['location'])==u['loc'] or u['tab']=='Used')]
    if near: NM.append((u['id'],sorted(near,key=lambda e:lev(rn(e['serial']),k))))
    if near:
        near.sort(key=lambda e:lev(rn(e['serial']),k))
        if len(near)==1: row(u,'Likely typo - one near-match RIMSS serial not on any tracker row (%d char diff)'%lev(rn(near[0]['serial']),k),near[0])
        else: out.append([u['id'],u['tab'],u['model'],u['ser'],u['loc'],'Likely typo - %d near-match RIMSS serials not on any tracker row; check the plate'%len(near),' / '.join(e['serial'] for e in near[:4])+(' ...' if len(near)>4 else ''),' / '.join(sorted({LM.get(e['location']) for e in near})),' / '.join(sorted({e['model'] for e in near})),' / '.join(e['wgid'] for e in near[:4])])
    else: row(u,'Not in RIMSS, no near match')
order=['Serial spelling','Likely typo','Duplicate','Blank','Not in RIMSS']
rk={'Sandy':0,'Springville':1,'St. George':2}
out.sort(key=lambda x:(next(i for i,p in enumerate(order) if x[5].startswith(p)),rk.get(x[4],3),x[4],x[1],x[2],x[3]))
cnt=collections.Counter(next(p for p in order if x[5].startswith(p)) for x in out)
print(cnt,'no-serial part rows',nos,len(out))
s=Side(style='thin',color='D9D9D9');B=Border(left=s,right=s,top=s,bottom=s)
navy=PatternFill('solid',fgColor='1F4E78');sub=PatternFill('solid',fgColor='DDEBF7');pink=PatternFill('solid',fgColor='FCE4E4')
names={'Serial spelling':'Serial spelling corrected from RIMSS','Likely typo':'Likely typo (near-match RIMSS serial)','Duplicate':'Duplicate serial across tracker rows','Blank':'Blank serial','Not in RIMSS':'Not in RIMSS, no near match'}
W=openpyxl.Workbook();ws=W.active;ws.title='Wrong Serials'
H=['Tracker record ID','Tab','Model','Serial on tracker','Tracker Location','Problem','Likely correct serial (RIMSS)','RIMSS Location','RIMSS Model','WGID']
ws.append(['Tracker units with wrong or unverifiable serials vs RIMSS (Wholegood Count 10/20/2026) - tracker build 10/22/2026 1:35 PM MT']);ws.merge_cells('A1:J1')
ws['A1'].font=Font(name='Calibri',size=13,bold=True,color='1F4E78')
ws.append(['Excluded: %d attachment part-count rows with no serial. Used units have no store on the tracker; their RIMSS location is shown when known.'%nos]);ws.merge_cells('A2:J2')
ws['A2'].font=Font(name='Calibri',size=10,italic=True,color='1F4E78')
ws.append(H)
for c in ws[3]: c.font=Font(name='Calibri',bold=True,color='FFFFFF');c.fill=navy;c.alignment=Alignment(horizontal='center',vertical='center',wrap_text=True);c.border=B
cur=None
for x in out:
    g=next(p for p in order if x[5].startswith(p))
    if g!=cur:
        cur=g;ws.append([names[g]+' (%d)'%cnt[g]]);r=ws.max_row;ws.merge_cells(start_row=r,start_column=1,end_row=r,end_column=10)
        for c in ws[r]: c.font=Font(name='Calibri',bold=True,color='1F4E78');c.fill=sub;c.border=B
    ws.append(x)
    for c in ws[ws.max_row]:
        c.font=Font(name='Calibri',size=10,bold=c.column==1);c.border=B;c.alignment=Alignment(vertical='top',wrap_text=c.column==6)
        if g in('Likely typo','Duplicate'): c.fill=pink
for k,v in zip('ABCDEFGHIJ',[14,12,22,24,14,52,26,14,18,9]): ws.column_dimensions[k].width=v
ws.freeze_panes='A4';ws.auto_filter.ref='A3:J%d'%ws.max_row
S=W.create_sheet('Counts');S.append(['Problem type','Units'])
for c in S[1]: c.font=Font(name='Calibri',bold=True,color='FFFFFF');c.fill=navy;c.border=B
for g in order: S.append([names[g],cnt[g]])
S.append(['Total listed',sum(cnt.values())]);S.append(['Excluded: part-count rows with no serial',nos])
for r in S.iter_rows(min_row=2):
    for c in r: c.font=Font(name='Calibri',size=10);c.border=B
S.column_dimensions['A'].width=46;S.column_dimensions['B'].width=10
json.dump([(i,[{x:e[x] for x in ('serial','model','location','wgid')} for e in n]) for i,n in NM],open('/tmp/nm.json','w'))
by=collections.Counter((next(p for p in order if x[5].startswith(p)),x[4]) for x in out);print(sorted(by.items()))
