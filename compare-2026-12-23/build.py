from load import *
import json, csv, datetime as dt
res=json.load(open('hits.json'))
TODAY=dt.date(2026,12,23)
def d(s):
    m,dd,y=s.split('/'); return dt.date(int(y),int(m),int(dd))
def iso(s):
    return d(s).isoformat() if s else ''

# possible matches for not-found items
POSSIBLE = {
 9:  ('Sandy Equipment', 100, 'possible match', 'Mounted on SVL75-3HCC KBCZ053CAS1K48268 (same invoice 9002201417), but the sheet writes the DCU serial as 8662260652949510 (one extra digit). Likely a typo for 866226062949510.'),
 19: ('Sandy Equipment', 29, 'possible match', 'Mounted on KX040-5R3A KBCDZ18CKT3C16845 (same invoice 9001718027), but the sheet writes the DCU serial as 866266064387743 (missing a 2). Likely a typo for 866226064387743.'),
 164:('St. George Equipment', 112, 'possible match', 'St. George Equipment row 112 is an LX2620HSD whose serial is entered only as 21925, the last 5 digits of KBUBFAHRPT1H21925.'),
 331:('Sandy Loose Attachments', 662, 'possible match', 'Sandy Loose Attachments row 662 is a V5266 66" Broom (PTO), Qty 1, On Hand, but has no serial.'),
}

def g(row,i): return row[i].strip() if i < len(row) else ''

def sold_info(row):
    # detect layout
    if len(row)>5 and g(row,0)[:4]=='2026' or (len(row)>5 and g(row,5) and g(row,1) and not g(row,0)[:1].isdigit() and g(row,2)=='' ):
        pass
    new = len(row)>6 and g(row,5)!='' and g(row,2)!='' and (g(row,0)=='' or g(row,0)[:2]=='20') and g(row,1) in ('On Hand','Sold','Pending - Final Signature','Dealer transfer','Quoted')
    if new:
        return dict(model=g(row,2), serial=g(row,5), branch=g(row,6), loc=g(row,7), att=g(row,8), salesman=g(row,9), cust=g(row,10), salestat=g(row,11), status=g(row,1), inv=g(row,0), owned=g(row,3), aged=g(row,4), layout='new')
    return dict(model=g(row,0), serial=g(row,1), branch=g(row,2), loc=g(row,3), att=g(row,6), salesman=g(row,4), cust=g(row,5), salestat='', status='', inv='', owned='', aged='', layout='old')

out=[]
for it in res:
    L=int(it['line'])
    hits=[h for h in it['hits'] if h[0]!='Review log']
    rec=dict(line=L, page=it['page'], model=it['model'], serial=it['serial'], invoice=it['invoice'], balance=it['balance'],
             invoice_date=iso(it['invoice_date']), due_date=iso(it['due_date']), kubota_status=it['status'],
             result='', match_type='', tab='', row='', all_rows='', store='', branch='', location='', sheet_status='', sheet_model='',
             inventoried_date='', customer='', owned='', aged='', mounted_on='', notes='', flags=[])
    due=d(it['due_date'])
    days=(due-TODAY).days
    rec['days_to_due']=days
    if days<0: rec['flags'].append(f'Invoice past due (due {due.isoformat()}, {-days} days ago)')
    elif days<=45: rec['flags'].append(f'Invoice due soon ({due.isoformat()}, in {days} days)')
    primary=None
    if hits:
        # prefer non-sold tab if both
        nonsold=[h for h in hits if h[0]!='Sold Sheet ']
        primary=(nonsold or hits)[0]
        rec['match_type']='exact'
    elif L in POSSIBLE:
        t,r,_,_=POSSIBLE[L]
        primary=(t,r,None,'possible','')
        rec['match_type']='possible match'
    if primary is None:
        rec['result']='Not found'
        rec['flags'].append('Not found anywhere')
        out.append(rec); continue
    t=primary[0]; r=primary[1]
    row=load(t)[r-1]
    rec['tab']=t.strip(); rec['row']=r
    rec['all_rows']='; '.join(f"{h[0].strip()} row {h[1]}" for h in hits) if hits else f'{t.strip()} row {r} (possible)'
    if t.endswith('Equipment'):
        rec['sheet_model']=g(row,2); rec['owned']=g(row,3); rec['aged']=g(row,4)
        rec['branch']=g(row,6); rec['location']=g(row,7)
        rec['sheet_status']=g(row,1) or 'On Hand (blank)'
        rec['inventoried_date']=g(row,0)
        rec['customer']=g(row,10)
        extra=[x for x in [g(row,11), g(row,12)] if x]
        rec['notes']='; '.join(extra)
        store = t.replace(' Equipment','')
        rec['store']=store
        if primary[2]==8:
            rec['mounted_on']=f"{g(row,2)} {g(row,5)}"
    elif t.endswith('Loose Attachments'):
        rec['sheet_model']=g(row,2); rec['owned']=g(row,4)
        rec['branch']=g(row,7); rec['location']=g(row,8)
        rec['sheet_status']=g(row,1) or 'On Hand (blank)'
        rec['inventoried_date']=g(row,0)
        rec['customer']=g(row,14); rec['notes']=g(row,15)
        rec['store']=t.replace(' Loose Attachments','')
        rec['status_group']=g(row,12); rec['history']=g(row,10)
    elif t=='Sold Sheet ':
        s=sold_info(row)
        rec['sheet_model']=s['model']; rec['branch']=s['branch']; rec['location']=s['loc']
        rec['sheet_status']=s['status'] or '(Sold Sheet)'
        rec['inventoried_date']=s['inv']; rec['owned']=s['owned']; rec['aged']=s['aged']
        cust=s['cust']; 
        if s['salestat']: cust=(cust+' / '+s['salestat']).strip(' /')
        rec['customer']=cust
        rec['store']=s['branch'] or ''
        if primary[2] in (6,7,8,10):
            rec['mounted_on']=f"{s['model']} {s['serial']}"
        rec['sold_layout']=s['layout']
        if s['layout']=='old':
            # sale status may sit in other columns; capture text
            txt=' | '.join(x.strip() for x in row if x.strip() and x.strip() not in ('TRUE','FALSE'))
            rec['sold_row_text']=txt
    # result
    if rec['match_type']=='possible match':
        rec['result']='Possible match'
        rec['notes']=(POSSIBLE[L][3]+(' '+rec['notes'] if rec['notes'] else '')).strip()
    elif t=='Sold Sheet ':
        rec['result']='On Sold Sheet only'
    else:
        rec['result']='Found'
    out.append(rec)
json.dump(out,open('stage1.json','w'),indent=1)
for x in out:
    print(x['line'],x['model'],x['serial'],'|',x['result'],'|',x['tab'],x['row'],'|',x['store'],'|',x['branch'],'|',x['location'],'|',x['sheet_status'],'|',x['sheet_model'],'|',x['inventoried_date'],'|',x['customer'][:30],'|',x['mounted_on'],'|',x['all_rows'])
