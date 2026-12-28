import pickle,collections,re,datetime,sys
exec(open('analyze.py').read().split('# ---------- Sold Sheet index')[0])  # defs only (reads d, TABS, helpers)
items,eq,ls=pickle.load(open('mine.pkl','rb'))
for it in items:
    if it['cat']=='Status conflict' and it['issue'].startswith('Status is On Hand but Customer / Sales Order has'):
        it['cat']='Customer entry on unit in stock'
        it['issue']=it['issue'].replace('Status is On Hand but Customer / Sales Order has','Unit is On Hand but Customer / Sales Order has')+' It may be a note rather than a customer.'
        it['fix']="If it is a note, move it to Notes. If it is a customer, check whether the unit is sold or pending and fix the status."
REV=d['Review']
tabset=set(TABS)
HEADER_TYPES=('Model Group','Category','Fits Group')
def livecell(tab,row,ci):
    g=d[tab]; return g[row-1][ci] if 0<row<=len(g) else None
rev_items=[];stale=[]
def other_from_text(t):
    o=[]
    tl=t.lower()
    if re.search(r'stg|st\.? ?george',tl): o.append('St. George')
    if re.search(r'springville|spv|spr\b',tl): o.append('Springville')
    if 'sandy' in tl: o.append('Sandy')
    return o
general=[]
for r in REV[1:]:
    if not any(r): continue
    n,typ,tab,row,br,mp,sid,det=r[0],r[1],r[2],r[3],r[4],r[5],r[6],r[7]
    det=s(det)
    if tab not in tabset or not isinstance(row,(int,float)) or row=='' :
        general.append(r); continue
    row=int(row)
    kind=TABS[tab][1]
    # verify
    ok=True
    sidn=norm(sid)
    rowserial=norm(livecell(tab,row,3)); rowmodel=norm(livecell(tab,row,2 if kind=='E' else 1))
    if sidn and rowserial and not (sidn in rowserial or rowserial in sidn): ok=False
    if not sidn and mp and rowmodel and norm(mp)!=rowmodel: ok=False
    if not ok: stale.append((n,tab,row,sid,rowserial)); 
    rt=s(livecell(tab,row,18 if kind=='E' else 16))
    if rt in HEADER_TYPES: continue
    model=s(mp); serial=s(sid); other=''; cat=None; issue=det; fix=''
    if typ=='Same serial at two stores':
        cat='Same serial in two places'
        ents=re.findall(r'((?:[A-Z][A-Za-z\.]*\s?)+ (?:Equipment|Loose Attachments)) row (\d+) \(([^)]*)\)',det)
        oth=[(t,int(rw),inf) for t,rw,inf in ents if not (t.strip()==tab and int(rw)==row)]
        issue="Same serial is also listed at "+'; '.join(f"{t.strip()} row {rw} ({inf})" for t,rw,inf in oth)+'.'
        other=', '.join(sorted({TABS[t.strip()][0] for t,_,_ in oth if t.strip() in TABS}))
        fix="Find the machine and confirm which store has it. Fix or remove the wrong listing."
    elif typ=="Unit listed on another store's tab":
        cat="Branch doesn't match tab"; other=br or ''
        issue=det if det.endswith('.') else det+'.'
        fix=f"Confirm which store really has it. If it is at {TABS[tab][0]}, change Branch; if not, move the row to the right tab."
    elif typ.startswith('Possible duplicate serial'):
        cat='Near-duplicate serial'
        parts=re.findall(r'(\S+) \[(.*?)\]',det)
        oth=[p for p in parts if not p[1].startswith(f"{tab} row {row} ")]
        m=oth[0] if oth else None
        issue=f"Serial is one character different from {m[0]} ({m[1]})." if m else det
        other=', '.join(sorted({TABS[t][0] for t in tabset if m and t+' row' in m[1]} - {TABS[tab][0]})) if m else ''
        fix="Check the serial plates. If it is one machine, fix the typo and remove the duplicate."
    elif typ in('Unit also on Sold Sheet','Attachment on Sold Sheet but listed on hand'):
        cat='Also on Sold Sheet'; other='Sold Sheet'
        issue=det.replace('Status here:','This row says').replace('Sold Sheet row(s)','Also on the Sold Sheet, row')
        fix="Check whether it was sold, transferred or is still here. Make the Sold Sheet and this tab agree."
    elif typ=='Same attachment ID listed more than once':
        cat='Same serial in two places'
        ents=re.findall(r'((?:[A-Z][A-Za-z\.]*\s?)+ (?:Equipment|Loose Attachments)) row (\d+) \(([^)]*)\)',det)
        oth=[(t,int(rw),inf) for t,rw,inf in ents if not (t.strip()==tab and int(rw)==row)]
        issue="Same attachment is also listed at "+'; '.join(f"{t.strip()} row {rw} ({inf})" for t,rw,inf in oth)+'.'
        other=', '.join(sorted({TABS[t.strip()][0] for t,_,_ in oth if t.strip() in TABS and TABS[t.strip()][0]!=TABS[tab][0]})) or 'Same store'
        fix="Find the attachment and confirm which store has it. Remove the wrong listing."
    elif typ=='Status unclear':
        cat='Status unclear'
        issue=det+'.'
        fix="Find out the real status (On Hand, Pending, Sold) and enter it."
    elif typ=='Transfer note on unit':
        cat='Transfer note - confirm store'
        q=re.search(r"'(.*?)'",det)
        note=q.group(1) if q else det
        issue=f"Transfer note on this row: '{note}'."
        o=[x for x in other_from_text(note) if x!=TABS[tab][0]]; other=', '.join(o)
        fix="Confirm which store has the machine now and make Branch, Location and the note agree."
    elif typ=='Hold / do-not-sell note':
        cat='Hold note'
        issue="Marked do not sell / hold." if 'Salesman cleared' not in det else "Marked 'Hold - do not sell'. The note used to be typed in the Salesman column."
        fix="Confirm the hold is still wanted and who asked for it. Put the reason in Notes."
    elif typ=='Unit missing serial number':
        cat='Blank field'; issue="Serial Number is blank."; fix="Get the serial from the machine plate and fill it in."
    elif typ in('Branch blank in source','Spot entered in Branch column'): continue
    elif typ in('Row without model or serial','Row without part number or serial'):
        cat='Empty or stray row'
        issue="Row has no model/part number or serial, only stray marks."; fix="Fill the row in, or have it removed."
    elif typ=='Non-date value in date column':
        cat='Out Date problem'
        mm=re.search(r"'(.*?)'",det); v=mm.group(1) if mm else ''
        issue=f"Out Date shows '{v}', which is not a date."; fix="If the unit left, enter the real date and fix the status. If not, clear the Out Date."
    elif typ=='Non-checkbox mark in inventory column':
        cat='Count mark is not a checkmark'
        mm=re.search(r'Inventory (\d{4}-\d\d-\d\d) column has (\'[^\']*\')',det)
        if mm: issue=f"The {mm.group(1)} count has {mm.group(2)} typed in instead of a checkmark, so it is not counted as checked."
        else: issue=det
        fix="Confirm whether the unit was counted that day and mark it correctly."
    elif typ=='Value not on dropdown list':
        cat='Model not on dropdown list'
        issue=f"Model {mp} is not on the Dropdown Lists tab."; fix="Add the model to the list or pick a listed model."
    else:
        general.append(r); continue
    rev_items.append(dict(store=TABS[tab][0],tab=tab,row=row,cat=cat,issue=issue,fix=fix,other=other,model=model,serial=serial,src='Review'))
print('review row items',len(rev_items),'stale',stale)
# merge: Review wins on (tab,row,cat)
rk={(i['tab'],i['row'],i['cat']) for i in rev_items}
final=list(rev_items)
for i in items:
    if (i['tab'],i['row'],i['cat']) in rk: continue
    # skip my items on header rows
    final.append(i)
# merge multiple 'Blank field' per row
bf=collections.defaultdict(list); out=[]
for i in final:
    if i['cat']=='Blank field' and i['src']=='Check': bf[(i['tab'],i['row'])].append(i)
    else: out.append(i)
for k,lst in bf.items():
    names=[]
    for i in lst:
        m=re.match(r'Blank: (.*)\.$',i['issue'])
        names+= m.group(1).split(', ') if m else ['Branch'] if i['issue'].startswith('Branch') else [i['issue']]
    names=list(dict.fromkeys(names))
    base=dict(lst[0]); base['issue']='Blank: '+', '.join(names)+'.'; base['fix']='Fill in the missing '+('field' if len(names)==1 else 'fields')+'.'
    out.append(base)
final=out
# remove my blank-field items duplicated by Review 'Blank field' serial missing
# grouping
def sig(i):
    t=i['issue']
    if i['cat']=='Not counted in 60+ days': return 'blank' if t.startswith('No count') else 'dated'
    return re.sub(r"\d+",'#',t)[:60]
grp=collections.defaultdict(list)
for i in final:
    if i['src']=='Check': grp[(i['tab'],i['cat'],sig(i))].append(i)
def ranges(rows):
    rows=sorted(set(rows)); out=[]; a=b=rows[0]
    for x in rows[1:]:
        if x==b+1: b=x
        else: out.append((a,b)); a=b=x
    out.append((a,b)); return ', '.join(str(a) if a==b else f"{a}-{b}" for a,b in out)
drop=set(); grouped=[]
for k,lst in grp.items():
    if len(lst)>60:
        for i in lst: drop.add(id(i))
        first=min(lst,key=lambda x:x['row']); rows=[x['row'] for x in lst]
        base=lst[0]['issue']
        if first['cat']=='Not counted in 60+ days' and sig(lst[0])=='dated':
            ds=sorted(re.search(r'\d{4}-\d\d-\d\d',x['issue']).group(0) for x in lst)
            base=f"Last counted before 2026-10-08, dates from {ds[0]} to {ds[-1]}"
        grouped.append(dict(store=first['store'],tab=first['tab'],row=first['row'],cat=first['cat'],model='(many rows)',serial='',
            issue=f"{len(lst)} rows on this tab: {base[:-1] if base.endswith('.') else base} (first row linked). Rows: {ranges(rows)}."[:49000],
            fix=lst[0]['fix'],other='',src='Check',grouped=len(lst)))
final=[i for i in final if id(i) not in drop]+grouped
# general review items
def first_row(tab,pred):
    for i,r in enumerate(d[tab],1):
        if i>1 and pred(r): return i
extra=[]
for r in general:
    typ,tab=r[1],r[2]; det=s(r[7])
    if typ=='Inventory header dated after today':
        extra.append(dict(store='Sandy',tab='Sandy Equipment',row=1,cat='Count dates to confirm',model='',serial='',
            issue="Count dates 2026-12-04 (Sandy Equipment) and 2026-12-03 (Sandy Loose Attachments) were entered after 2026-12-02.",
            fix="Confirm those are the days the counts were really done.",other='',src='Review'))
    elif typ=='Dates in Sale Status column':
        rows=[i for i,x in enumerate(d[tab],1) if i>1 and s(x[10]).startswith('Unclear - Date')]
        extra.append(dict(store='St. George',tab=tab,row=rows[0],cat='Status unclear',model='(many rows)',serial='',
            issue=f"{len(rows)} rows have a date (or 'REC 9/4/2025') where the status should be. Rows: {ranges(rows)}.",
            fix="Replace each date with the real status (On Hand, Sold, Pending) and move the date to Notes.",other='',src='Review',grouped=len(rows)))
    elif typ=='Description and serial in mixed positions':
        extra.append(dict(store='St. George',tab=tab,row=280,cat='Odd characters / spaces',model='',serial='',
            issue="On some rows (for example rows 280-287) a description sits where the serial should be, or a serial sits in the description.",
            fix="Check each row against the part tag and put the part number, description and serial in the right columns.",other='',src='Review'))
    elif typ=='Serial kept in Customer column':
        rows=[i for i,x in enumerate(d[tab],1) if i>1 and re.match(r'(?i)sn[:#]',s(x[13]))]
        extra.append(dict(store='Springville',tab=tab,row=rows[0],cat='Stock number in Customer column',model='(many rows)',serial='',
            issue=f"{len(rows)} rows have a stock number like 'SN:1000SP' in Customer / Sales Order. Rows: {ranges(rows)}.",
            fix="Move the stock number to the Serial or Notes column so Customer / Sales Order only holds customers.",other='',src='Review',grouped=len(rows)))
final+=extra
# general items I skip
print('general skipped:',collections.Counter(r[1] for r in general if r[1] not in('Inventory header dated after today','Dates in Sale Status column','Description and serial in mixed positions','Serial kept in Customer column')))
order={'Equipment':0,'Loose Attachments':1}
final.sort(key=lambda i:(STORES.index(i['store']),order[i['tab'].split(' ',1)[1] if i['tab'].split(' ',1)[0]!='St.' else i['tab'].split(' ',2)[2]],i['row'],i['cat']))
pickle.dump(final,open('final.pkl','wb'))
c=collections.Counter((i['store'],i['cat']) for i in final)
for k,v in sorted(c.items()): print(k,v)
print(len(final),collections.Counter(i['store'] for i in final))
