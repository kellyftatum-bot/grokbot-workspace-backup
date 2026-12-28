import openpyxl,csv,re,collections,datetime,warnings
warnings.filterwarnings('ignore')
TODAY=datetime.datetime(2026,10,23)
def bucket(m):
    if not m: return None
    m=m.upper().replace(' ','')
    rules=[(r'^RTV-?XG850',lambda:'RTV XG850'),(r'^RTV520',lambda:'RTV520'),(r'^RTVX2C',lambda:'RTV-X2C'),(r'^RTVX2L',lambda:'RTV-XL'),
      (r'^RTVX2-',lambda:'RTV-X2'),(r'^RTVX4',lambda:'RTV-X4'),(r'^SCL1000',lambda:'SCL1000'),(r'^Z452',lambda:'Z452'),(r'^Z781',lambda:'Z781'),(r'^ZD1211',lambda:'Z1211'),
      (r'^R640',lambda:'R640 Cab'),(r'^K(X)?008',lambda:'K008'),(r'^KX018-4',lambda:'KX018-4R1'),(r'^KX057',lambda:'KX057-5R3A'),(r'^KX080',lambda:'KX080-5R3A'),
      (r'^KX040-5R1',lambda:'KX040-5R1A'),(r'^KX040-',lambda:'KX040-5R3A'),(r'^KX033-4R1',lambda:'KX033-4R1'),(r'^KX033-4R3',lambda:'KX033 Cab'),
      (r'^KX030-4R1',lambda:'KX030-4R1'),(r'^KX030-4R[23]',lambda:'KX030 Cab'),(r'^U10',lambda:'U10-5'),(r'^U17',lambda:'U17-5'),
      (r'^U27-4R1',lambda:'U27'),(r'^U27-4R[23]',lambda:'U27 Cab'),(r'^U35',lambda:'U35 Cab'),(r'^U48',lambda:'U48 Cab'),(r'^U55',lambda:'U55 Cab'),
      (r'^BX23S',lambda:'BX23S'),(r'^BX1880',lambda:'BX1880'),(r'^BX2380',lambda:'BX2380'),(r'^BX2680',lambda:'BX2680'),(r'^B2301',lambda:'B2301'),(r'^B2601',lambda:'B2601'),
      (r'^F2510',lambda:'F2510'),(r'^F3710',lambda:'F3710'),(r'^M4D?-071',lambda:'M4-071 Cab'),(r'^M5-091|^M5-91',lambda:'M5-91 Cab'),(r'^M5-111',lambda:'M5-111 Cab'),(r'^M7060',lambda:'M7060 Cab'),(r'^M62',lambda:'M62R41')]
    for p,f in rules:
        if re.match(p,m): return f()
    t=re.match(r'^(MX\d{4}(?=HST)|LX\d{4}|L\d{4}|L47)(.*)$',m)
    if t:
        b,s=t.groups()
        if b.startswith('L') and not b.startswith('LX') and b!='L47' and not re.match(r'^(HST|DT|PRM|DLX|HSD|$)',s+'$' if not s else s): return None
        cab=bool(re.search(r'(HSTC|HSDC|PRMC|DLXC|HDC|HSTC-LE)',s))
        if b.startswith('L') and not b.startswith('LX') and s.startswith('HST') and not cab: return b+'HST'
        nm=b+(' Cab' if cab else '')
        if 'CWP' in s: nm+=' CWP'
        return nm
    t=re.match(r'^(SSV|SVL)(\d+X?)(.*)$',m)
    if t:
        f,n,s=t.groups()
        cab=('HC' in s) or ('CC' in s) or s.endswith('HRC') or s.endswith('HFRC')
        return f+n+(' Cab' if cab else '')
    return None
norm=lambda s:re.sub(r'[^A-Z0-9]','',str(s or '').upper())
flags=[]
def F(sev,typ,item,serial,detail,cite): flags.append(dict(Severity=sev,Type=typ,Item=item,Serial=serial,Detail=detail,Cite=cite))
# Tracker
wb=openpyxl.load_workbook('Tracker.xlsx',data_only=True,read_only=True);ws=wb['Equipment']
R=list(ws.iter_rows(values_only=True));h=R[0];T=[]
for i,r in enumerate(R[1:],2):
    d=dict(zip(h,r));d['_row']=i;d['_bucket']=bucket(d['Model']);d['_ser']=norm(d['Serial #']);T.append(d)
# RIMSS
ws=openpyxl.load_workbook('RIMSS_WG_10.23.26.xlsx',data_only=True).active
Q=list(ws.iter_rows(values_only=True));H=Q[0];RM=[]
locmap={'Sandy':'Sandy','St George':'St. George','Springville':'Springville'}
for i,r in enumerate(Q[1:],2):
    d=dict(zip(H,r));d['_row']=i;d['_bucket']=bucket(d['Model']) if d['Make']=='KUBOTA' else None;d['_ser']=norm(d['Serial #'])
    d['_loc']=locmap.get(str(d['Location / Company']).split('/')[0]);RM.append(d)
RMm=[d for d in RM if d['_bucket']]
# Locator
L=[]
for r in csv.DictReader(open('locator_parsed.csv')):
    if 'Bonneville' not in r['Dealer'] or r['Dealer'].startswith('of '): continue
    c=r['City'];r['_loc']='Sandy' if 'Sandy' in c else 'Springville' if 'Springville' in c else 'St. George' if 'Washington' in c else None
    r['_bucket']=bucket(r['Model']);r['_ser']=norm(r['Serial']);L.append(r)
K=list(csv.DictReader(open('kfit.csv')))
TF='BEC_Inventory_Tracker.xlsx (10/22 3:59 PM MT)';RF='RIMSS WG 10.23.26.xlsx';KF='K-Fit scan 01M5N2BQ5Y17T0A4YVYX29VSW9.pdf'
tc=lambda d:f"{TF} Equipment!R{d['_row']} ({d['Source Tab']}!R{d['Source Row']})"
rc=lambda d:f"{RF} Sheet!R{d['_row']}"
lc=lambda d:f"Locator {d['src_file']} p{d['page']} y{d['y']}"
SOLDISH=('Customer assigned (status blank)','Sale in progress')
# indices
def idx(lst):
    m=collections.defaultdict(list)
    for d in lst:
        if d['_ser']: m[d['_ser']].append(d)
    return m
Ti,Ri,Li=idx(T),idx(RM),idx(L)
def fuzzy(s,index):
    if len(s)>=5:
        hits=[k for k in index if k.endswith(s[-5:]) and k!=s]
        return hits
    return []
# Blank/dup
for d in T:
    if not d['_ser']: F('Medium','Blank serial','Tracker '+str(d['Model']),'',f"No serial on tracker row",tc(d))
    elif len(d['_ser'])<8: F('Low','Short/partial serial','Tracker '+str(d['Model']),d['Serial #'],'Serial too short to match Kubota PIN',tc(d))
    if not d['Model']: F('Medium','Blank model','Tracker','',d['_ser'],tc(d))
    if d['Last Inventoried'] is None: F('Medium','Never inventoried','Tracker '+str(d['Model']),d['Serial #'],'Last Inventoried blank',tc(d))
    elif (TODAY-d['Last Inventoried']).days>30: F('Low','Stale count date','Tracker '+str(d['Model']),d['Serial #'],f"Last Inventoried {d['Last Inventoried']:%m/%d/%Y} ({(TODAY-d['Last Inventoried']).days} days)",tc(d))
for s,v in Ti.items():
    if len(v)>1: F('High','Duplicate serial','Tracker '+str(v[0]['Model']),s,f"{len(v)} tracker rows share this serial",'; '.join(tc(d) for d in v))
for s,v in Ri.items():
    if len(v)>1: F('High','Duplicate serial','RIMSS '+str(v[0]['Model']),s,f"{len(v)} RIMSS rows share this serial",'; '.join(rc(d) for d in v))
for d in RM:
    if not d['_ser']: F('Medium','Blank serial/stock#','RIMSS '+str(d['Model']),'',str(d['Description']),rc(d))
    if d['Make']=='KUBOTA' and not d['Model']: F('Low','Blank model','RIMSS',d['Serial #'],str(d['Description']),rc(d))
nva=sum(1 for d in RM if d['Arrival Date']=='#VALUE!')
F('High','Malformed column',RF,'',f"Arrival Date = #VALUE! on {nva} of {len(RM)} rows; Extract Date has time only (00:00) on all rows; Sold Date #VALUE! on {sum(1 for d in RM if d['Sold Date']=='#VALUE!')} rows. RIMSS age/stale-date checks not possible.",f"{RF} cols Q, O, L")
# Cross-source serial presence
for d in T:
    if not d['_ser'] or len(d['_ser'])<8: continue
    st=d['Derived Status']
    if d['_ser'] not in Ri:
        fz=fuzzy(d['_ser'],Ri);extra=f"; near-match RIMSS serial {fz[0]} ({rc(Ri[fz[0]][0])})" if fz else ''
        F('High' if st=='Available' else 'Medium','In Tracker, not in RIMSS',str(d['Model']),d['Serial #'],f"Tracker {d['Location']} status '{st}'; no RIMSS AFS row{extra}",tc(d))
    if d['_ser'] not in Li and d['_bucket']:
        pass
for d in RMm:
    if not d['_ser']: continue
    if d['_ser'] not in Ti:
        fz=fuzzy(d['_ser'],Ti);extra=f"; near-match tracker serial {fz[0]} ({tc(Ti[fz[0]][0])})" if fz else ''
        F('High','In RIMSS, not in Tracker',str(d['Model']),d['Serial #'],f"RIMSS AFS at {d['_loc']}, not on tracker{extra}",rc(d))
for d in L:
    miss=[n for n,ix in (('RIMSS',Ri),('Tracker',Ti)) if d['_ser'] not in ix]
    if miss:
        F('High','In Product Locator, not in '+'/'.join(miss),d['Model'],d['Serial'],f"Kubota shows AVAIL at {d['_loc']}, shipped {d['Shipped']}, age {d['Age']}d",lc(d))
# Location / model mismatches
for s,ld in Li.items():
    ld=ld[0]
    for n,ix,cf,lk in (('Tracker',Ti,tc,'Location'),('RIMSS',Ri,rc,'_loc')):
        if s in ix:
            o=ix[s][0]
            if o[lk]!=ld['_loc']: F('Medium',f'Location mismatch Locator vs {n}',ld['Model'],ld['Serial'],f"Locator {ld['_loc']}, {n} {o[lk]}",lc(ld)+'; '+cf(o))
            if bucket(o['Model'])!=ld['_bucket']: F('Medium',f'Model mismatch Locator vs {n}',ld['Model'],ld['Serial'],f"Locator {ld['Model']}, {n} {o['Model']}",lc(ld)+'; '+cf(o))
for s,td in Ti.items():
    td=td[0]
    if s in Ri:
        o=Ri[s][0]
        if o['_loc']!=td['Location']: F('Medium','Location mismatch Tracker vs RIMSS',str(td['Model']),td['Serial #'],f"Tracker {td['Location']}, RIMSS {o['_loc']}",tc(td)+'; '+rc(o))
        if norm(o['Model'])!=norm(td['Model']): F('Low','Model text mismatch Tracker vs RIMSS',str(td['Model']),td['Serial #'],f"Tracker '{td['Model']}', RIMSS '{o['Model']}'",tc(td)+'; '+rc(o))
        if td['Derived Status'] in SOLDISH: F('Medium','Sold/assigned on Tracker but still AFS in RIMSS',str(td['Model']),td['Serial #'],f"Tracker '{td['Derived Status']}' ({td['Customer / SO# (raw)']}); RIMSS AFS",tc(td)+'; '+rc(o))
# K-Fit counts
cnt=lambda lst:collections.Counter(d['_bucket'] for d in lst if d['_bucket'])
tcnt=cnt(T);rcnt=cnt(RMm);lcnt=cnt(L)
kb={k['bucket']:k for k in K}
summary=[]
for b in sorted(set(kb)|set(tcnt)|set(rcnt)|set(lcnt)):
    k=kb.get(b);kv=int(k['inv']) if k else None
    row=dict(Bucket=b,KFit_Inv=kv,KFit_OO=(k['oo'] if k else None),Tracker_OH=tcnt.get(b,0),RIMSS_AFS=rcnt.get(b,0),Locator_AVAIL=lcnt.get(b,0),KFit_cite=(f"{KF} p{k['page']} {k['col']} line {k['line']}" if k else 'not on K-Fit'),Note=(k['note'] if k else ''))
    vals=[v for v in (kv,row['Tracker_OH'],row['RIMSS_AFS']) if v is not None]
    row['Mismatch']='Y' if len(set(vals))>1 else ''
    summary.append(row)
    if row['Mismatch']:
        F('Medium' if abs(max(vals)-min(vals))<3 else 'High','K-Fit count mismatch',b,'',f"K-Fit inv {kv}, Tracker {row['Tracker_OH']}, RIMSS AFS {row['RIMSS_AFS']}, Locator AVAIL {row['Locator_AVAIL']}",row['KFit_cite']+f"; {TF} Equipment; {RF}")
for k in K:
    if k['note'].startswith('margin'): F('Medium','K-Fit annotation',k['bucket'],'',f"K-Fit shows inv {k['inv']} but margin says '{k['note'][8:]}'",f"{KF} p{k['page']} {k['col']} line {k['line']}")
unm_t=collections.Counter(d['Model'] for d in T if not d['_bucket']);unm_r=collections.Counter(d['Model'] for d in RM if d['Make']=='KUBOTA' and d['_ser'] in Ti and not d['_bucket'])
# BEC view
view=[]
for d in T:
    r=Ri.get(d['_ser'],[None])[0] if d['_ser'] else None;l=Li.get(d['_ser'],[None])[0] if d['_ser'] else None
    view.append({'Tracker Row':d['_row'],'Record ID':d['Record ID'],'Location':d['Location'],'Model':d['Model'],'K-Fit bucket':d['_bucket'],'Serial':d['Serial #'],'Derived Status':d['Derived Status'],'Last Inventoried':d['Last Inventoried'],'Mounted Attachments':d['Mounted Attachments'],'In RIMSS 10.23':'Y' if r else 'N','RIMSS Row':r['_row'] if r else None,'RIMSS Loc':r['_loc'] if r else None,'In Locator':'Y' if l else 'N','Locator Loc':l['_loc'] if l else None,'Locator Cite':lc(l) if l else None,'Source':f"{d['Source Tab']}!R{d['Source Row']}"})
order={'High':0,'Medium':1,'Low':2}
flags.sort(key=lambda f:(order[f['Severity']],f['Type']))
for i,f in enumerate(flags,1): f['Flag #']=i
wbo=openpyxl.Workbook();s=wbo.active;s.title='Summary'
c=collections.Counter((f['Severity'],f['Type']) for f in flags)
s.append(['BEC Kubota Audit 2026-10-23 (read-only audit; no source edited)']);s.append([])
s.append(['Sources',f"{TF}; {RF} (OneDrive, mod 10/23 12:39 PM MT); Product Locator 24 PDFs (Kubota portal, 10/23); {KF} (handwritten K-Fit 10/21/26, hand-transcribed)"])
s.append(['Total discrepancies',len(flags)]);s.append([])
s.append(['Severity','Type','Count'])
for (a,b),n in sorted(c.items(),key=lambda x:(order[x[0][0]],-x[1])): s.append([a,b,n])
s.append([]);s.append(['Tracker models with no K-Fit bucket',str(dict(unm_t))])
def sheet(name,rows):
    w=wbo.create_sheet(name)
    if not rows: return
    cols=list(rows[0].keys());w.append(cols)
    for r in rows: w.append([r[k] if not isinstance(r[k],list) else str(r[k]) for k in cols])
sheet('Discrepancies',[{k:f[k] for k in ['Flag #','Severity','Type','Item','Serial','Detail','Cite']} for f in flags])
sheet('KFit_Count_Compare',summary)
sheet('BEC_View',view)
sheet('KFit_Transcription',K)
sheet('Locator_Parsed',[{k:v for k,v in r.items()} for r in csv.DictReader(open('locator_parsed.csv'))])
wbo.save('BEC_Audit_2026-10-23.xlsx')
print(len(flags));print(c);print('unmapped T',unm_t)
for f in flags[:25]: print(f)
