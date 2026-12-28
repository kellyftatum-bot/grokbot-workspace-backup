import json, csv, html
from collections import OrderedDict, Counter
out=json.load(open('stage3.json'))
by={x['line']:x for x in out}
E=html.escape

def loc_disp(x):
    if not x['tab']: return ''
    l=x['location'] or '(no location)'
    return l

def where(x):
    if not x['tab']: return 'Not found'
    s=f"{x['tab']} row {x['row']}"
    if ';' in x['all_rows']:
        s=x['all_rows']
    if x['mounted_on'] and (x['model']=='DCU6770' or x['line']==159) and x['mounted_on'].split()[-1]!=x['serial']:
        s+=f" (mounted on {x['mounted_on']})"
    return s

def status_disp(x):
    s=x['sheet_status']
    if s=='On Hand (blank)': s='(blank = On Hand)'
    return s

def cust_disp(x):
    c=x['customer']
    n=x['notes']
    parts=[]
    if c: parts.append(c)
    if n and x['result']!='Possible match': parts.append(n)
    return '; '.join(parts)

def owned_disp(x):
    if not x['tab'] or x['tab']=='Sold Sheet': return x['owned'] or ''
    return x['owned'] or ''

ISSUE_SHORT={'A':'Sold Sheet','B':'Other store','C':'Not found','D':'Possible match','E':'Duplicate','F':'Model mismatch','G':'Model differs (R1A/R3A)','H':'Past due','I':'Due soon','J':'Customer/pending','K':'Hold','L':'Transfer note','M':'Count issue','N':'Older count date'}

# ---------- CSV ----------
cols=['line','page','model','serial','invoice','balance','invoice_date','due_date','kubota_status','result','match_type','tab','row','all_rows','store','branch','location','mounted_on','sheet_status','sheet_model','inventoried_date','customer','notes','owned','aged','issues']
with open('results.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(cols[:-1]+['flags'])
    for x in out:
        row=[x.get(c,'') for c in cols[:-1]]
        fl=list(x['flags'])+[ISSUE_SHORT[i] for i in x['issues'] if ISSUE_SHORT[i] not in ' '.join(fl)]
        row.append('; '.join(dict.fromkeys(fl)))
        w.writerow(row)

# ---------- counts ----------
C=Counter(x['result'] for x in out)
found=[x for x in out if x['result']=='Found']
found_sandy=[x for x in found if x['store']=='Sandy']
found_other=[x for x in found if x['store']!='Sandy']
sold=[x for x in out if x['result']=='On Sold Sheet only']
poss=[x for x in out if x['result']=='Possible match']
nf=[x for x in out if x['result']=='Not found']

def money(s): return s

# ---------- Section 2 grouping ----------
def group_key(x):
    if x['result']=='On Sold Sheet only':
        st=x['store'] or 'store not shown'
        return (3, f"Sold Sheet ({st})", x['location'] or '(no location)')
    if x['result']=='Possible match':
        return (4, f"Possible match: {x['store']}", x['location'] or '(no location)')
    order={'Sandy':0,'Springville':1,'St. George':2}[x['store']]
    return (order, x['store'], x['location'] or '(no location)')

LOCS=['Overflow','Front Lot','Front Display','Lobby','Crate','Yard-Crated','Done Line','Canopy','Repair area','(no location)']
def loc_sort(l):
    return (LOCS.index(l) if l in LOCS else 50, l)

sec2=[x for x in out if x['result']!='Not found']
groups=OrderedDict()
for x in sorted(sec2, key=lambda x:(group_key(x)[0], loc_sort(group_key(x)[2]), x['model'], x['serial'])):
    k=group_key(x)
    groups.setdefault((k[0],k[1]), OrderedDict()).setdefault(k[2],[]).append(x)

def row_html(x, show_store=False):
    flags=[ISSUE_SHORT[i] for i in x['issues'] if i not in ('C',)]
    cls=''
    if x['result']=='On Sold Sheet only': cls='sold'
    if x['result']=='Possible match': cls='poss'
    return (f'<tr class="{cls}"><td>{E(x["model"])}</td><td class="ser">{E(x["serial"])}</td><td>{E(where(x))}</td>'
            f'<td>{E(status_disp(x))}</td><td>{E(x["inventoried_date"])}</td><td>{E(cust_disp(x))}</td><td class="c">{E(x["owned"])}</td>'
            f'<td>{E(x["due_date"])}</td><td class="fl">{E(", ".join(flags))}</td></tr>')

HEAD='<tr><th>Model</th><th>Serial</th><th>Where it is listed</th><th>Sheet status</th><th>Inventoried</th><th>Customer / notes</th><th>Owned</th><th>Kubota due</th><th>Flags</th></tr>'

s2=[]
for (o,gname),locs in groups.items():
    n=sum(len(v) for v in locs.values())
    s2.append(f'<h3>{E(gname)} <span class="cnt">{n} item{"s" if n!=1 else ""}</span></h3>')
    for l,items in locs.items():
        s2.append(f'<h4>{E(l)} <span class="cnt">{len(items)}</span></h4>')
        s2.append('<table class="main">'+HEAD+''.join(row_html(x) for x in items)+'</table>')

# ---------- Section 3 ----------
NF_NOTE={
 17:'Invoiced 2026-12-11 on invoice 9002296192 with SVL65-2SHFCC KBCZ022CVTLE51734. That machine is on Sandy Equipment row 85 (Overflow, On Hand) and lists only "74LLC-A4266", no DCU.',
 24:'Standalone invoice 9001876150 for $1,497.67 (much smaller than the machine-paired DCU invoices). No machine shares this invoice.',
 34:'Invoiced on 9002072544 with KX040-5R3A KBCDZ18CKT3D17500. That machine is on Sandy Equipment row 35 (Overflow, On Hand; model entered as KX040-5R1A) and lists K7870-6000, K7910-9009, K7875-2493579, but no DCU.',
 45:'Standalone invoice 9002155861 for $3,351.60. No machine shares this invoice.',
 47:'Invoiced on 9002210658 with SVL75-3HCC KBCZ053CHS1K48256. That machine is on Sandy Equipment row 105 (Overflow, On Hand) with the attachments cell blank.',
 70:'Invoiced on 9002265820 with U27-4R1 KBCGH12CVTZJ48263. That machine is on Sandy Equipment row 13 (Overflow, On Hand) and says "NO ATTACH".',
 71:'Invoiced on 9002265821 with KX040-5R3AP KBCDZ18CLT3G18873. That machine is on Sandy Equipment row 21 (Overflow, On Hand) and says "NO ATTACH".',
 82:'Invoiced 2026-12-22 on 9002324569 with KX040-5R3A KBCDZ18CET3F18520, which is also not on the sheet.',
 83:'Invoiced 2026-12-21 on 9002320916 with U27-4R1 KBCGH12CKTZJ48260, which is also not on the sheet.',
 90:'No row with this serial on any tab. Sandy Equipment row 9 is a KX018-4R1 whose serial is entered as KBCZ053CVS1L48918, which is the serial of SVL75-3HFCC on Sold Sheet row 2136 (Review log issue "Unit also on Sold Sheet"). That row is not this unit.',
 98:'Invoiced 2026-12-22 on 9002324569 with DCU6770 866226068475163. On Order row 37 is a Sandy KX040-5R3A marked Invoiced with date 2026-12-23, which may be this unit, but On Order has no serials to confirm it.',
 201:'Invoiced 2026-12-21.',
 216:'Invoiced 2026-12-22.',
 219:'Invoiced 2026-12-22.',
 220:'Invoiced 2026-12-21.',
 232:'Invoiced 2026-12-22.',
 233:'Invoiced 2026-12-21.',
 321:'Invoiced 2026-12-21 on 9002320916 with DCU6770 866226068476880, which is also not on the sheet.',
}
POSS_NOTE={
 9:'Sandy Equipment row 100: SVL75-3HCC KBCZ053CAS1K48268 (Overflow, On Hand) lists "DCU6770-8662260652949510". That is one extra digit; the machine shares invoice 9002201417 with this DCU. Likely the same DCU with a typo.',
 19:'Sandy Equipment row 29: KX040-5R3A KBCDZ18CKT3C16845 (Overflow, On Hand) lists "DCU6770-866266064387743". That is missing a "2"; the machine shares invoice 9001718027 with this DCU. Likely the same DCU with a typo.',
 164:'St. George Equipment row 112: LX2620HSD, serial entered only as "21925", Yard, Pending - Waiting on Attachments, customer Kelly Walker, with LA535-F4983 mounted. Same model and last 5 digits.',
 331:'Sandy Loose Attachments row 662: V5266 66" Broom (PTO), Qty 1, On Hand, no serial recorded. Same part number only.',
}
s3=['<table class="main"><tr><th>Model</th><th>Serial</th><th>Invoice</th><th>Invoice date</th><th>Due</th><th>Balance</th><th>What the sheet shows</th></tr>']
for x in nf:
    s3.append(f'<tr><td>{E(x["model"])}</td><td class="ser">{E(x["serial"])}</td><td>{E(x["invoice"])}</td><td>{E(x["invoice_date"])}</td><td>{E(x["due_date"])}</td><td class="r">{E(x["balance"])}</td><td>{E(NF_NOTE.get(x["line"],""))}</td></tr>')
s3.append('</table>')
s3.append('<h3 style="page-break-before: always">Possible matches (not confirmed)</h3>')
s3.append('<table class="main"><tr><th>Model</th><th>Serial</th><th>Invoice</th><th>Due</th><th>Possible location and why</th></tr>')
for x in poss:
    s3.append(f'<tr class="poss"><td>{E(x["model"])}</td><td class="ser">{E(x["serial"])}</td><td>{E(x["invoice"])}</td><td>{E(x["due_date"])}</td><td>{E(POSS_NOTE[x["line"]])}</td></tr>')
s3.append('</table>')

json.dump(dict(),open('/dev/null','w'))
open('parts.json','w').write(json.dumps({'s2':s2,'s3':s3}))
print(len(found),len(found_sandy),len(found_other),len(sold),len(poss),len(nf))
print(Counter(group_key(x)[1] for x in sec2))
