import re,collections,openpyxl,datetime as dt
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
# (item, kfit inv, kfit oo, page, mark/note)
K=[("B2301",3,2,1,"highlighted; margin 1"),("B2601",1,3,1,""),("BX1880",1,1,1,""),("BX2380",1,2,1,""),("BX23S",7,2,1,"highlighted; margin 4"),
("BX2680",3,0,1,"highlighted; margin 2; written over (reads BX2680, possibly BX2380 corrected)"),("F2510",2,0,1,"highlighted; margin 1"),("F3710",1,0,1,""),
("L2502HST",1,2,1,""),("L3302HST",3,4,1,""),("L3770 Cab",2,2,1,"highlighted; margin 2"),("L3902HST",1,7,1,""),("L3970 Cab",0,1,1,""),("L4270 Cab",1,0,1,""),
("L4470 Cab",1,0,1,""),("L4470 Cab CWP",0,1,1,""),("L47",0,1,1,""),("L4802HST",2,4,1,"highlighted; margin 1"),("L5070 Cab",0,1,1,""),("L6070 Cab",2,0,1,""),
("L6070 Cab CWP",6,2,1,"highlighted; margin 3"),("LX2620",1,5,1,""),("LX2620 Cab",6,0,1,"highlighted; margin 2"),("LX3520",2,0,1,""),("LX3520 Cab",5,1,1,"highlighted; margin 2"),
("LX4020",0,2,1,""),("LX4020 Cab",2,1,1,""),("K008",1,1,1,""),("KX018-4R1",6,2,1,""),("KX030-4R1",1,1,1,""),("KX030 Cab",1,2,1,""),("KX033-4R1",0,1,1,""),
("KX033 Cab",2,1,1,""),("KX040-5R1A",7,1,1,"highlighted; margin 2"),("KX040-5R3A",35,14,1,"highlighted; margin 15; '4R3T' crossed to '5R3A'"),("KX057-5R3A",9,7,1,""),
("KX080-5R3A",12,1,1,"highlighted; margin 3"),("U10-5",2,0,1,""),("U17-5",8,5,1,""),("U27",0,4,1,"highlighted; margin 1"),("U27 Cab",2,2,1,""),("U35 Cab",1,2,1,""),
("U48 Cab",3,1,1,"highlighted; margin 1"),("U55 Cab",7,1,1,"highlighted; margin 4"),
("M4-071 Cab",1,0,3,""),("M5-91 Cab",0,3,3,"margin note 'Sold to ARMY'"),("M5-111 Cab",0,1,3,""),("M62R41",0,1,3,"margin note 'Sold Victor'"),("M7060 Cab",2,0,3,""),
("MX4900HST",0,3,3,""),("MX4900 Cab",0,3,3,""),("MX5400",1,1,3,""),("MX5400 Cab",4,0,3,"highlighted; margin 2"),("MX6000",1,1,3,""),("MX6000 Cab",4,0,3,""),
("R640 Cab",5,4,3,"highlighted; margin 4"),("RTV-XG850",2,0,3,""),("RTV520",1,4,3,""),("RTV-X2",4,4,3,""),("RTV-X2C",47,20,3,"highlighted; margin 16"),
("RTV-XL",1,6,3,"written 'RTV-XL' (taken as RTV-X2L)"),("RTV-X4",5,12,3,"highlighted; margin 1"),("Z452",2,0,3,""),("Z781",1,0,3,""),("Z1211",1,0,3,""),
("SCL1000",23,20,3,""),("SSV65",3,None,3,"highlighted; margin 2; no on-order written"),("SSV65 Cab",6,1,3,"highlighted; margin 2"),("SSV75",5,0,3,"highlighted; margin 4"),
("SSV75 Cab",17,3,3,"highlighted; margin 3"),("SVL110 Cab",2,11,3,""),("SVL50X Cab",0,0,3,""),("SVL65",2,0,3,""),("SVL65 Cab",13,11,3,""),("SVL75",1,None,3,"no on-order written"),
("SVL75 Cab",18,44,3,""),("SVL97 Cab",16,26,3,"highlighted; margin 19")]
def N(m): return re.sub(r'[^A-Z0-9]','',str(m or '').upper())
def cab(m):
    x=re.sub(r'(-1|-LE)$','',str(m).upper().strip())
    return bool(re.search(r'(CWP|CC|HSDC|HSTC|PRMC|HRC|HFRC|HC|DLXT)$',x)) or bool(re.search(r'R3[AT]?$|R2$',x)) or x.startswith(('M4','M5','M7060','R640','U35','U48','U55','SVL97','SVL110','M62'))
def fam(item):
    b=item.replace(' Cab','').replace(' CWP','');b=N(b)
    b={'K008':'K0?X?008','BX23S':'BX23S','RTVXL':'RTVX2L','RTVX2':'RTVX2(?![CL])','RTVX4':'RTVX4','Z1211':'ZD?1211','M5111':'M5(?!\\d)','M591':'M5(?!\\d)','M4071':'M4(?!\\d)','KX0405R3A':'KX0405?R?3','KX0405R1A':'KX0405R1','L47':'L47(?!\\d)','M62R41':'M62','MX4900HST':'MX4900','MX5400':'MX5400','MX6000':'MX6000'}.get(b,re.sub(r'(HST)$','',b))
    return b
def match(item,m):
    nm=N(m)
    if item=='L3770 Cab': return nm.startswith('L3770')
    if item=='KX080-5R3A': return nm.startswith('KX080')
    if item.startswith('M5-'):
        if nm.startswith('M5111'): return item=='M5-111 Cab'
        if nm.startswith(('M5091','M591')): return item=='M5-91 Cab'
        if not re.match(r'M5(?!\d)',nm): return False
        return True
    if not re.match(fam(item),nm): return False
    if item in('RTV-X2C','RTV-XL','RTV-X4','RTV-X2','RTV-XG850','RTV520','SCL1000','F2510','F3710','Z452','Z781','Z1211','K008','KX018-4R1','KX040-5R1A','KX040-5R3A','KX057-5R3A','KX080-5R3A','U10-5','U17-5','M62R41','R640 Cab','U35 Cab','U48 Cab','U55 Cab','M4-071 Cab','M5-91 Cab','M5-111 Cab','M7060 Cab','SVL110 Cab','SVL97 Cab','SVL50X Cab') or item.startswith(('B2','BX','L2502','L3302','L3902','L4802','L47')): 
        return True
    if item in('KX030-4R1','KX033-4R1'): return 'R1' in nm[5:]
    if item in('KX030 Cab','KX033 Cab'): return 'R1' not in nm[5:]
    if 'CWP' in item: return 'CWP' in nm
    if item.endswith('Cab'): return cab(m) and 'CWP' not in nm
    if item=='U27': return not cab(m)
    return not cab(m)
LOC=('Sandy','Springville','St. George')
rl=lambda x:'St. George' if 'George' in str(x) else 'Springville' if 'Spring' in str(x) else 'Sandy' if 'Sandy' in str(x) else str(x)
tw=openpyxl.load_workbook('/workspace/scratch/tracker_pre_modelovr.xlsx',read_only=True)
def tab(n):
    it=tw[n].iter_rows(values_only=True);h=next(it);return [dict(zip(h,r)) for r in it if any(r)]
EQ=tab('Equipment');OO=[o for o in tab('On Order') if o['Counts as On Order']=='Yes' and o['Item Class']=='Machine']

for _x in EQ:
    if N(_x['Serial #'])=='KBUB6AHRPT1A68643' and _x['Location']=='St. George': _x['Model']='B2601HSD-1';_x['Model Family']='B2601'
rw=openpyxl.load_workbook('/workspace/scratch/rimss/RIMSS_2026-10-21.xlsx',read_only=True).active
it=rw.iter_rows(values_only=True);h=next(it);RM=[dict(zip(h,r)) for r in it if r[0] and r[9]]
used=collections.Counter()
out=[];unm={'EQ':set(),'OO':set(),'RM':set()}
for item,ki,ko,pg,note in K:
    e=[x for x in EQ if match(item,x['Model'])];o=[x for x in OO if match(item,x['Part # / Model'])];r=[x for x in RM if match(item,x['Model']) and str(x.get('New Used') or '')!='Used']
    for x in e: used['EQ',x['Record ID']]+=1
    for x in o: used['OO',x['Record ID']]+=1
    for x in r: used['RM',x['Wholegood Id']]+=1
    th=collections.Counter(x['Location'] for x in e);to=collections.Counter()
    for x in o: to[x['Location']]+=x['Qty'] or 0
    rh=collections.Counter(rl(x['Company Location']) for x in r)
    T=sum(th.values());TO=sum(to.values());RH=sum(rh.values())
    flag=[]
    if ki!=RH: flag.append('K-Fit inv %s vs RIMSS %s'%(ki,RH))
    if ki!=T: flag.append('K-Fit inv %s vs Tracker %s'%(ki,T))
    if RH!=T: flag.append('RIMSS %s vs Tracker %s'%(RH,T))
    if ko is not None and ko!=TO: flag.append('K-Fit on order %s vs Tracker %s'%(ko,TO))
    models=sorted({str(x['Model']) for x in e}|{str(x['Part # / Model']) for x in o}|{str(x['Model']) for x in r})
    ser='; '.join('%s: %s'%(L,', '.join(str(x['Serial #'])[-8:] for x in e if x['Location']==L)) for L in LOC if th[L])
    out.append([item,ki,ko,RH]+[rh[L] for L in LOC]+['n/a',T]+[th[L] for L in LOC]+[TO]+[to[L] for L in LOC]+['; '.join(flag) or 'Agree',', '.join(models),ser,'p.%d'%pg+('; '+note if note else '')])
dbl=[k for k,v in used.items() if v>1]
lo={'EQ':sorted({x['Model'] for x in EQ if used['EQ',x['Record ID']]==0}),'OO':sorted({x['Part # / Model'] for x in OO if used['OO',x['Record ID']]==0}),'RM':sorted({str(x['Model']) for x in RM if used['RM',x['Wholegood Id']]==0 and str(x.get('New Used'))!='Used' and re.match(r'^(B2|BX|F\d|L\d|LX|KX|K0|U\d|M\d|MX|R6|RTV|Z|SCL|SSV|SVL)',str(x['Model']).upper())})}
