import pickle,collections,re,datetime,json,sys
d=pickle.load(open(sys.argv[1] if len(sys.argv)>1 else 'd2.pkl','rb'))
TODAY=datetime.datetime(2026,12,7); CUT=TODAY-datetime.timedelta(days=60)
TABS={'Sandy Equipment':('Sandy','E',1548844889),'Sandy Loose Attachments':('Sandy','L',1681200671),
 'Springville Equipment':('Springville','E',91588162),'Springville Loose Attachments':('Springville','L',507786772),
 'St. George Equipment':('St. George','E',1610182319),'St. George Loose Attachments':('St. George','L',1492498688)}
STORES=['Sandy','Springville','St. George']
def s(x): return '' if x is None else str(x).strip()
def norm(x): return re.sub(r'\s+','',s(x)).upper()
def dstr(x):
    if isinstance(x,datetime.datetime): return x.strftime('%Y-%m-%d')
    return s(x)
items=[]  # dict
def add(tab,row,cat,issue,fix,other='',model='',serial='',src='Check'):
    items.append(dict(store=TABS[tab][0],tab=tab,row=row,cat=cat,issue=issue,fix=fix,other=other,model=model,serial=serial,src=src))
def grid(tab): return d[tab]
def cell(tab,row,col): 
    g=d[tab]; 
    return g[row-1][col] if row-1<len(g) and col<len(g[row-1]) else None

# ---------- Sold Sheet index
sold=collections.defaultdict(list)
SS=d['Sold Sheet']
for i,r in enumerate(SS,1):
    if i<4: continue
    for c in r:
        n=norm(c)
        if len(n)>=5: sold[n].append(i)
def sold_desc(i):
    r=SS[i-1]; return ' | '.join(s(c) for c in r[:10] if s(c))[:140]

# ---------- parse equipment rows
eq=[]  # dict per data row
for t,(st,kind,gid) in TABS.items():
    if kind!='E': continue
    for i,r in enumerate(d[t],1):
        if i==1: continue
        rt=s(r[18])
        if rt in('Model Group','Category'): continue
        model,serial=s(r[2]),s(r[3])
        if not(model or serial): continue
        eq.append(dict(tab=t,store=st,row=i,date=r[0],status=s(r[1]),model=model,serial=serial,branch=s(r[4]),loc=s(r[5]),
            att=s(r[6]),sales=s(r[7]),cust=s(r[8]),notes=s(r[9]),out=r[10],intake=r[11],sg=s(r[13]),rt=rt,hist=s(r[22]),grp=s(r[17])))
ls=[]
for t,(st,kind,gid) in TABS.items():
    if kind!='L': continue
    for i,r in enumerate(d[t],1):
        if i==1: continue
        rt=s(r[16])
        if rt=='Fits Group': continue
        if not any(s(x) for x in r[:15]): continue
        ls.append(dict(tab=t,store=st,row=i,date=r[0],part=s(r[1]),desc=s(r[2]),serial=s(r[3]),qty=r[4],branch=s(r[5]),loc=s(r[6]),fits=s(r[7]),
          hist=s(r[8]),status=s(r[10]),sg=s(r[11]),sales=s(r[12]),cust=s(r[13]),notes=s(r[14]),rt=rt))

def expected_group(st):
    l=st.lower()
    if l.startswith('on hand') or l.startswith('hold') or l.startswith('quoted') or l.startswith('dealer transfer'): return 'On Hand'
    if l.startswith('pending'): return 'Pending'
    if l.startswith('sold'): return 'Sold'
    if l.startswith('unclear') or l.startswith('needs review'): return 'Review'
    return None

# ---------- EQUIPMENT CHECKS
byserial=collections.defaultdict(list)
for e in eq:
    n=norm(e['serial'])
    if n: byserial[n].append(e)
# 1 duplicates across rows / tabs / sold sheet
for n,lst in byserial.items():
    if len(lst)>1:
        for e in lst:
            others=[o for o in lst if o is not e]
            desc='; '.join(f"{o['tab']} row {o['row']} ({o['branch'] or '-'}, {o['loc'] or '-'}, {o['status'] or '-'})" for o in others)
            oth=sorted({o['store'] for o in others if o['store']!=e['store']})
            if not oth: oth=sorted({o['store'] for o in others})
            add(e['tab'],e['row'],'Same serial in two places',f"Same serial is also listed at {desc}.",
              "Find the machine and confirm which store has it. Fix or remove the wrong listing.",', '.join(oth) if any(o['store']!=e['store'] for o in others) else 'Same store',e['model'],e['serial'])
for e in eq:
    n=norm(e['serial'])
    if not n: continue
    hits=[]
    if n in sold:
        # require model family sanity for short serials
        hits=sold[n]
    if hits and e['sg']!='Sold':
        add(e['tab'],e['row'],'Also on Sold Sheet',f"Serial is on the Sold Sheet (row {', '.join(map(str,hits[:3]))}: {sold_desc(hits[0])}) but this row says {e['status'] or 'no status'}.",
            "Check whether the machine was sold, transferred or is still here. Make the Sold Sheet and this tab agree.",'Sold Sheet',e['model'],e['serial'])
# 2 branch
for e in eq:
    st=e['store']; b=e['branch']
    if not(e['serial'] or e['model']): continue
    if b and b.lower()!=st.lower():
        add(e['tab'],e['row'],"Branch doesn't match tab",f"Row is on the {st} tab but Branch says {b}"+(f" (Location '{e['loc']}')" if e['loc'] else '')+'.',
            f"Confirm which store really has the machine. If it is at {st}, change Branch; if not, move the row to the right tab.",b if b in STORES else b,e['model'],e['serial'])
    elif not b:
        add(e['tab'],e['row'],'Blank field',"Branch is blank.",f"Fill in Branch ({st}).", '',e['model'],e['serial'])
# 3 blanks
for e in eq:
    miss=[]
    if not e['loc']: miss.append('Location')
    if not e['status']: miss.append('Status')
    if not e['model']: miss.append('Machine Model')
    if not e['serial']: miss.append('Serial Number')
    if miss:
        add(e['tab'],e['row'],'Blank field',"Blank: "+', '.join(miss)+'.',"Fill in the missing "+('field' if len(miss)==1 else 'fields')+" from the machine or the paperwork.",'',e['model'],e['serial'])
# 4 status vs group / customer
for e in eq:
    exp=expected_group(e['status'])
    if e['status'] and exp and e['sg']!=exp:
        add(e['tab'],e['row'],'Status conflict',f"Status says '{e['status']}' but Status Group is '{e['sg'] or 'blank'}'.","Check the real status of the machine and make Status and Status Group agree.",'',e['model'],e['serial'])
    if e['status'] and not exp:
        add(e['tab'],e['row'],'Status conflict',f"Status '{e['status']}' is not a status the tracker recognizes.","Pick the right status from the list.",'',e['model'],e['serial'])
    if exp in('Pending','Sold') and not e['cust']:
        add(e['tab'],e['row'],'Status conflict',f"Status is '{e['status']}' but Customer / Sales Order is blank.","Add the customer and sales order, or correct the status if it is not sold or pending.",'',e['model'],e['serial'])
    if e['status'].lower().startswith('on hand') and e['cust']:
        add(e['tab'],e['row'],'Status conflict',f"Status is On Hand but Customer / Sales Order has '{e['cust'][:60]}'.","Check whether this unit is sold or pending a sale. If not, clear the customer entry.",'',e['model'],e['serial'])
    if e['status'] and exp=='On Hand' and e['sg']=='' : pass
# 5 out date
for e in eq:
    if s(e['out']) and (e['sg']=='On Hand' or e['status'].lower().startswith('on hand')):
        add(e['tab'],e['row'],'Out Date problem',f"Out Date is '{dstr(e['out'])}' but the unit is listed On Hand.","If the unit left, update the status. If not, clear the Out Date.",'',e['model'],e['serial'])
# 6 model vs serial
def fam(m):
    m=m.upper().strip(); mm=re.match(r'[A-Z]+\d+',m); return mm.group(0) if mm else m.split('-')[0]
pm=collections.defaultdict(collections.Counter)
for e in eq:
    n=norm(e['serial'])
    if len(n)>=14 and e['model']: pm[n[:7]][fam(e['model'])]+=1
for e in eq:
    n=norm(e['serial'])
    if len(n)>=14 and e['model']:
        c=pm[n[:7]]; top,cnt=c.most_common(1)[0]; tot=sum(c.values())
        if fam(e['model'])!=top and tot>=3 and cnt/tot>=0.8:
            add(e['tab'],e['row'],"Model doesn't match serial",f"Model {e['model']} but serial prefix {n[:7]} is used by {top} units on the tracker ({cnt} of {tot}).","Check the serial plate. Fix the model or the serial.",'',e['model'],e['serial'])
# 7 odd characters
for e in eq:
    probs=[]
    for lab,v in (('Serial',e['serial']),('Model',e['model'])):
        if not v: continue
        raw=v
        if re.search(r'\s',raw) and lab=='Serial': probs.append(f"{lab} has a space in it ('{raw}')")
        if re.search(r'[^A-Za-z0-9\-/ .]',raw): probs.append(f"{lab} has an odd character ('{raw}')")
        if lab=='Serial' and re.fullmatch(r'KB[A-Z0-9]+',raw.upper()) and len(raw)!=17: probs.append(f"Serial '{raw}' is {len(raw)} characters (Kubota serials are 17)")
        if lab=='Serial' and raw!=raw.upper() and raw.upper().startswith('KB'): probs.append(f"Serial '{raw}' has lowercase letters")
    if probs:
        add(e['tab'],e['row'],'Odd characters / spaces',"; ".join(probs)+'.',"Check the serial plate and retype it cleanly.",'',e['model'],e['serial'])
# raw stray whitespace (before strip)
for t in [t for t,v in TABS.items() if v[1]=='E']:
    for i,r in enumerate(d[t],1):
        if i==1: continue
        for ci,lab in ((3,'Serial'),(2,'Model')):
            v=r[ci]
            if isinstance(v,str) and v!=v.strip():
                e=next((x for x in eq if x['tab']==t and x['row']==i),None)
                if e: add(t,i,'Odd characters / spaces',f"{lab} has extra spaces before or after it ('{v}').","Retype it without the extra spaces.",'',e['model'],e['serial'])
# 8 near dups (equipment)
def ed1(a,b):
    if a==b: return False
    if len(a)==len(b): return sum(x!=y for x,y in zip(a,b))==1
    if abs(len(a)-len(b))==1:
        if len(a)<len(b): a,b=b,a
        return any(a[:k]+a[k+1:]==b for k in range(len(a)))
    return False
ser=[(norm(e['serial']),e) for e in eq if len(norm(e['serial']))>=8]
for i in range(len(ser)):
    for j in range(i+1,len(ser)):
        a,ea=ser[i]; b,eb=ser[j]
        if ed1(a,b):
            for x,y in ((ea,eb),(eb,ea)):
                add(x['tab'],x['row'],'Near-duplicate serial',f"Serial is one character different from {y['serial']} ({y['tab']} row {y['row']}, {y['loc'] or '-'}, {y['model']}, {y['status'] or '-'}).","Check the serial plates. If it is one machine, fix the typo and remove the duplicate.",y['store'] if y['store']!=x['store'] else 'Same store',x['model'],x['serial'])
# 9 stale
for e in eq:
    if e['sg'] in('Sold',): continue
    dt=e['date']
    if isinstance(dt,datetime.datetime):
        if dt<CUT: add(e['tab'],e['row'],'Not counted in 60+ days',f"Last count date is {dstr(dt)} ({(TODAY-dt).days} days ago).","Count it at the next inventory.",'',e['model'],e['serial'])
    elif e['serial'] or e['model']:
        add(e['tab'],e['row'],'Not counted in 60+ days',"No count date on this row.","Count it at the next inventory and enter the date.",'',e['model'],e['serial'])

# ---------- LOOSE CHECKS
def idkey(l):
    sr=norm(l['serial']); p=norm(l['part'])
    if not sr: return None
    if '?' in sr: return None
    if sr.startswith(p+'-'): sr=sr[len(p)+1:]
    elif sr.startswith(p) and p: sr=sr[len(p):].lstrip('-')
    return (p,sr)
byid=collections.defaultdict(list)
for l in ls:
    k=idkey(l)
    if k and l['rt']!='Part': byid[k].append(l)
for k,lst in byid.items():
    if len(lst)>1:
        for l in lst:
            others=[o for o in lst if o is not l]
            desc='; '.join(f"{o['tab']} row {o['row']}" for o in others)
            oth=sorted({o['store'] for o in others if o['store']!=l['store']})
            add(l['tab'],l['row'],'Same serial in two places',f"Same attachment serial is also listed at {desc}.","Find the attachment and confirm which store has it. Remove the wrong listing.",', '.join(oth) if oth else 'Same store',l['part'],l['serial'])
for l in ls:
    isitem=l['rt']!='Part'
    b=l['branch']; st=l['store']
    if (l['part'] or l['serial']) and b and b.lower()!=st.lower():
        add(l['tab'],l['row'],"Branch doesn't match tab",f"Branch says {b} but the row is on the {st} tab.","Confirm which store has it and fix Branch or move the row.",b,l['part'],l['serial'])
    elif (l['part'] or l['serial']) and not b:
        add(l['tab'],l['row'],'Blank field',"Branch is blank.",f"Fill in Branch ({st}).",'',l['part'],l['serial'])
    miss=[]
    if (l['serial'] or l['qty'] not in(None,'') or l['status']) and not l['part'] and l['rt']!='Incomplete Row': miss.append('Part Number')
    if not l['fits'] and (l['part'] or l['serial']): miss.append('Fits')
    if miss:
        add(l['tab'],l['row'],'Blank field',"Blank: "+', '.join(miss)+'.',"Fill in the missing "+('field' if len(miss)==1 else 'fields')+".",'',l['part'],l['serial'])
    counted=isitem and (l['serial'] or l['qty'] not in(None,'') or l['status'])
    if counted and l['part']:
        m2=[]
        if not l['loc']: m2.append('Location')
        if not l['status']: m2.append('Status')
        if m2:
            add(l['tab'],l['row'],'Blank field',"Blank: "+', '.join(m2)+'.',"Fill in the missing "+('field' if len(m2)==1 else 'fields')+".",'',l['part'],l['serial'])
    # qty
    q=l['qty']
    if isitem and l['part'] and (l['serial'] or l['status'] or q not in(None,'') or l['rt'] in('Unit','Single-Line Item','Count Line')):
        if q in(None,''):
            add(l['tab'],l['row'],'Qty problem',"Qty is blank.","Enter how many are on hand (0 if none).",'',l['part'],l['serial'])
        elif isinstance(q,str):
            add(l['tab'],l['row'],'Qty problem',f"Qty is text ('{q}'), not a number.","Change it to a number.",'',l['part'],l['serial'])
        else:
            if q==0 and l['status'].lower().startswith('on hand'):
                add(l['tab'],l['row'],'Qty problem',"Qty is 0 but Status says On Hand.","Recount and make Qty and Status agree.",'',l['part'],l['serial'])
            if q>0 and 'not on hand' in l['status'].lower():
                add(l['tab'],l['row'],'Qty problem',f"Qty is {q:g} but Status says Not On Hand.","Recount and make Qty and Status agree.",'',l['part'],l['serial'])
            if q>1 and l['serial']:
                add(l['tab'],l['row'],'Qty problem',f"Qty is {q:g} on a row with a serial number.","One serial should be one piece. Split the row or fix Qty.",'',l['part'],l['serial'])
            if q<0: add(l['tab'],l['row'],'Qty problem',f"Qty is negative ({q:g}).","Fix Qty.",'',l['part'],l['serial'])
    # status conflicts
    exp=expected_group(l['status'])
    if l['status'] and l['status'].lower().startswith('qty 0'): exp='Not On Hand'
    if l['status'] and exp and l['sg']!=exp:
        add(l['tab'],l['row'],'Status conflict',f"Status says '{l['status']}' but Status Group is '{l['sg'] or 'blank'}'.","Check the real status and make the two agree.",'',l['part'],l['serial'])
    if exp=='Sold' and not (l['cust'] or l['sales']):
        add(l['tab'],l['row'],'Status conflict',"Status is Sold but Salesman and Customer / Sales Order are both blank.","Add the customer and sales order.",'',l['part'],l['serial'])
    if exp=='On Hand' and l['sales'] and l['cust'] and not re.match(r'(?i)sn[:#]|trans|on |take|see |extra',l['cust']):
        add(l['tab'],l['row'],'Status conflict',f"Status is On Hand but it has a salesman ({l['sales']}) and customer ('{l['cust'][:50]}').","Check whether this attachment is sold or pending. If not, clear the customer entry.",'',l['part'],l['serial'])
    # odd chars
    probs=[]
    for lab,v in (('Part Number',l['part']),('Serial',l['serial'])):
        if not v: continue
        if '?' in v: probs.append(f"{lab} '{v}' has question marks (serial not filled in)")
        elif re.search(r'\s',v) : probs.append(f"{lab} '{v}' has spaces in it")
        elif re.search(r'[^A-Za-z0-9\-]',v): probs.append(f"{lab} '{v}' has an odd character")
    if probs:
        add(l['tab'],l['row'],'Odd characters / spaces',"; ".join(probs)+'.',"Check the tag on the attachment and enter a clean part number / serial.",'',l['part'],l['serial'])
    # stale
    if isitem and l['part'] and l['sg']=='On Hand':
        dt=l['date']
        if isinstance(dt,datetime.datetime):
            if dt<CUT: add(l['tab'],l['row'],'Not counted in 60+ days',f"Last count date is {dstr(dt)} ({(TODAY-dt).days} days ago).","Count it at the next inventory.",'',l['part'],l['serial'])
        else:
            add(l['tab'],l['row'],'Not counted in 60+ days',"No count date on this row.","Count it at the next inventory and enter the date.",'',l['part'],l['serial'])
# raw whitespace loose
for t in [t for t,v in TABS.items() if v[1]=='L']:
    for i,r in enumerate(d[t],1):
        if i==1: continue
        for ci,lab in ((1,'Part Number'),(3,'Serial')):
            v=r[ci]
            if isinstance(v,str) and v!=v.strip():
                add(t,i,'Odd characters / spaces',f"{lab} has extra spaces before or after it ('{v}').","Retype it without the extra spaces.",'',s(r[1]),s(r[3]))
# loose near dup (look-alike only)
LA=set(['O0','0O','I1','1I','L1','1L','S5','5S','B8','8B'])
for t in set(l['tab'] for l in ls): pass
byp=collections.defaultdict(list)
for l in ls:
    n=norm(l['serial'])
    if len(n)>=7 and '?' not in n and l['rt']!='Part': byp[norm(l['part'])].append((n,l))
for p,lst in byp.items():
    for i in range(len(lst)):
        for j in range(i+1,len(lst)):
            a,la=lst[i]; b,lb=lst[j]
            if a!=b and len(a)==len(b):
                dif=[(x,y) for x,y in zip(a,b) if x!=y]
                if len(dif)==1 and (dif[0][0]+dif[0][1]) in LA:
                    for x,y in ((la,lb),(lb,la)):
                        add(x['tab'],x['row'],'Near-duplicate serial',f"Serial looks like {y['serial']} ({y['tab']} row {y['row']}) with one look-alike character different.","Check the tag and fix the typo if it is one piece.",y['store'] if y['store']!=x['store'] else 'Same store',x['part'],x['serial'])
pickle.dump((items,eq,ls),open('mine.pkl','wb'))
c=collections.Counter((i['store'],i['tab'].split()[-1],i['cat']) for i in items)
for k,v in sorted(c.items()): print(k,v)
print(len(items))
