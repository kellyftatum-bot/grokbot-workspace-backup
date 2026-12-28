import csv,json
k=list(csv.DictReader(open('kubota_rows.csv')))
kd={}
for r in k:
    d=r['inv_date']; m,dd,y=d.split('/'); 
    kd[(r['store'],r['serial'])]=f"{r['model']} inv {y}-{m}-{dd}"
def kinfo(store):
    s={'Sandy':'sandy','Springville':'springville','St. George':'stgeorge'}[store]
    return 'Inventory per Kubota '+store+'.pdf'
R=[]
def add(issue,store,ours,mo,mk,so,sk,kst,detail):
    R.append([issue,store,ours,mo,mk,so,sk,kinfo(kst) if kst else '',detail])

I1='1 - On Kubota, not on our store tabs'
I1s='1 - On Kubota, only on Sold Sheet (not on store tabs)'
I1d='1 - DCU6770 coupler on Kubota, serial not recorded on our tabs'
I2='2 - On our store tabs, not on Kubota'
I3m='3 - Model differs'
I3s='3 - Store differs'
I3t='3 - Status differs'
I4='4 - Serial typo (possible)'
I5='5 - Same serial on two of our store tabs'

# ---- 1 Sandy non-DCU not anywhere
for mk,sk,det in [
 ('KX018-4R1','KBCGF15CTTZF48918','Not on any live tab or Sold Sheet. Our Sandy Equipment r9 is labeled KX018-4R1 but carries serial KBCZ053CVS1L48918 (SVL75 family; Sold Sheet r2136 lists it as SVL75-3HFCC dealer transfer). Different units that only share the tail 48918.'),
 ('KX040-5R3AP','KBCDZ18CLT3G18873','Kubota invoice dated 2026-12-02 (likely new arrival).'),
 ('L3902HST-1','KBULVBHRKTGKF1593','Kubota invoice dated 2026-12-02 (likely new arrival).'),
 ('L3902HST-1','KBULVBHRPTGKF1589','Kubota invoice dated 2026-12-02 (likely new arrival).'),
 ('LX2620HSD','KBUBFAHRPT1H21925','Kubota invoice dated 2026-12-02 (likely new arrival).'),
 ('U27-4R1','KBCGH12CVTZJ48263','Kubota invoice dated 2026-12-02 (likely new arrival).'),
 ('RTVX2C-SKLH-1','A5KC2HDBPTG027187','Kubota invoice dated 2026-12-04 (likely new arrival).'),
 ('SCL1000','KBXLCA1UARLM19017','Kubota invoice dated 2026-12-04 (likely new arrival).'),
 ('SCL1000','KBXLCA1UTRLM19056','Kubota invoice dated 2026-12-04 (likely new arrival).'),
 ('SCL1000','KBXLCA1UVSLB19632','Kubota invoice dated 2026-12-04 (likely new arrival).'),
 ('RTVX2-SKLH-1','A5KP1HDBKTG026174','Kubota invoice dated 2026-09-02.'),
 ('LA1154A','F3352','Loader. Kubota invoice dated 2026-07-24.'),
 ('LA526','H2388','Loader. Kubota invoice dated 2026-12-02 (likely new arrival).'),
 ('LA526','H2389','Loader. Kubota invoice dated 2026-12-02 (likely new arrival).'),
 ('LA535','F4983','Loader. Kubota invoice dated 2026-12-02 (likely new arrival).'),
]:
    add(I1,'Sandy','', '',mk,'',sk,'Sandy',det)
add(I1,'Sandy','Sandy Loose Attachments r535','BH77','BH77','(no serial)','G0557','Sandy','Our Sandy Loose r535 has one BH77 On Hand with no serial, so it may be this unit, but the serial was never recorded.')
add(I1,'Sandy','Sandy Loose Attachments r731','V5266','V5266','(no serial)','22502422','Sandy','Our Sandy Loose r731 has one V5266 66" broom On Hand with no serial, so it may be this unit, but the serial was never recorded.')
# Sandy sold sheet only
for mk,sk,det in [
 ('KX040-4R1A','KBCDZ15CHR3G55016','Sold Sheet r1663: Springville, NORTH LOT, LMS, SHIPPED. Kubota Sandy still lists it AVAIL.'),
 ('RCK72R-F36','14474','Sold Sheet r1949: "mower deck: 14474", John M. Kubota Sandy still lists it AVAIL.'),
 ('RTV520-H','A5KA1DGACTG032559','Sold Sheet r2148: Sandy Overflow, slc school district, Delivered. Kubota Sandy still lists it AVAIL.'),
 ('SSV65PHRC','KBCZ131CJTGB28794','Sold Sheet r2004: Springville ALLEY, LMS Landscaping (RTO), sold Not Delivered. Kubota Sandy still lists it AVAIL.'),
]:
    add(I1s,'Sandy','Sold Sheet only',mk,mk,sk,sk,'Sandy',det)
# ---- 1 St George
for mk,sk,det in [
 ('KX018-4R1','KBCGF15CVTZH48947','Kubota invoice dated 2026-11-13.'),
 ('SVL75-3HFWVRCC','KBCZ053CKT1H59218','Kubota invoice dated 2026-11-13.'),
 ('SVL97-3HFCC','KBCZ065CAT1J25851','Kubota invoice dated 2026-11-16.'),
 ('SVL97-3HFCC','KBCZ065CLT1J25933','Kubota invoice dated 2026-11-13.'),
 ('SVL97-3HFCC','KBCZ065CVT1J26044','Kubota invoice dated 2026-11-13.'),
 ('LA344S','J5576','Loader. Kubota invoice dated 2026-09-16.'),
]:
    add(I1,'St. George','','',mk,'',sk,'St. George',det)
add(I1s,'St. George','Sold Sheet only','RTV-XG850','RTVXG850RLA24','A5KH1RGNERG054737','A5KH1RGNERG054737','St. George','Sold Sheet r1941: St. George Yard, "Transfered to sandy", "Picked up by TJ". Not on any store tab. Kubota St. George still lists it AVAIL.')
add(I1s,'St. George','Sold Sheet only','SCL1000','SCL1000','KBXLCA1UJSLJ21973','KBXLCA1UJSLJ21973','St. George','Sold Sheet r2096: Sandy Front lot, WASATCH EQUIP RENTAL, "Documents sent to Customer". Not on any store tab. Kubota St. George still lists it AVAIL.')

# ---- 1 DCU
for sk,det in [
 ('866226065922050','Not found anywhere in our workbook.'),
 ('866226066307202','Not found anywhere in our workbook.'),
 ('866226066387394','Not found anywhere in our workbook.'),
 ('866226066390760','Not found anywhere in our workbook.'),
 ('866226066651815','Not found anywhere in our workbook. Kubota invoice dated 2026-12-02 (likely new arrival).'),
 ('866226066704531','Not found anywhere in our workbook. Kubota invoice dated 2026-12-02 (likely new arrival).'),
]:
    add(I1d,'Sandy','','','DCU6770','',sk,'Sandy',det)
for sk,det in [
 ('866226062959071','Sold Sheet r1709: listed with sold KX057-5R3A KBCDZ37CCS3F23195 (TYRELL NISH cash sale, Sold Not delivered). Kubota Sandy still lists it AVAIL.'),
 ('866226066457221','Sold Sheet r1913: listed with SVL65-2SHFWRCC KBCZ022CCSLJ50111. Kubota Sandy still lists it AVAIL.'),
 ('866226066457957','Sold Sheet r1862: listed with KX057-5 (Cedar Ridge Homes cash sale, Delivered). Kubota Sandy still lists it AVAIL.'),
]:
    add(I1s,'Sandy','Sold Sheet only','','DCU6770','',sk,'Sandy',det)
res=json.load(open('fwd2.json'))
for r in res:
    if r['dcu'] and r['kstore']=='Springville' and not r['live_hits']:
        d=r['kinvdate']; m,dd,y=d.split('/')
        add(I1d,'Springville','','','DCU6770','',r['kserial'],'Springville',f'No DCU6770 serials are recorded on the Springville tabs, so this is a missing serial, not proof the coupler is missing. Kubota invoice dated {y}-{m}-{dd}.')
for r in res:
    if r['dcu'] and r['kstore']=='St. George' and not r['live_hits']:
        d=r['kinvdate']; m,dd,y=d.split('/')
        add(I1d,'St. George','','','DCU6770','',r['kserial'],'St. George',f'Only one DCU6770 serial is recorded on the St. George tab, so this is a missing serial, not proof the coupler is missing. Kubota invoice dated {y}-{m}-{dd}.')

# ---- 2 our in stock not on Kubota
cav=' Kubota report = units Kubota still marks AVAIL for this dealer number; rental, used or dealer-transfer units may not appear.'
sandy2=[
 (9,'On Hand','KX018-4R1','KBCZ053CVS1L48918','Serial is an SVL75-series serial; Sold Sheet r2136 lists it as SVL75-3HFCC, Springville, DEALER TRANSFER. Kubota Sandy lists a different KX018-4R1, KBCGF15CTTZF48918.'),
 (118,'Pending - Waiting on Items to Complete Sale','SVL97-3HFTCC','KBCZ065CCT1B20853','Notes say SOLD; customer Alarm Control Systems - CASH SALE. Its DCU 866226066289533 is also not on Kubota.'),
 (143,'On Hand','RTVX2C-PKLH-1','A5KC2HDBKSG014617','Sold Sheet r469 lists this serial as RTVX2C-SKLH-1, customer SALT CITY PROPERTY MANAGEMENT.'),
 (148,'On Hand','RTVX2C-SKLH-1','A5KC2HDBVTG022917',''),
 (149,'On Hand','RTVX2C-SKLH-1','A5KC2HDBCTG022916',''),
 (190,'On Hand','RTVX4-SKLH-1','A5KD2HDBJSG014364','Customer OKLAND CONST.'),
 (195,'On Hand','BX1880V-1','KBUC1AHRLS6CH5946',''),
 (220,'On Hand','L2502HST','KBULMDHRLSGJ28997',''),
 (247,'On Hand','MX6000HSTC','KBUL3CHCKS8B29193',''),
 (250,'On Hand','MX6000HSTC','KBUL3CHCPT8C32145','Customer "Post Malone".'),
 (260,'On Hand','F3710','KBGKDCD0PS6K20088','Location Crate.'),
]
for row,st,mo,so,det in sandy2:
    add(I2,'Sandy',f'Sandy Equipment r{row}',mo,'',so,'','Sandy',f'Our status: {st}. {det}{cav}'.strip())
spr2=[
 (27,'On Hand','KX040-5R3A','KBCDZ18CLT3B16607','Customer MITCHELL X.'),
 (44,'Pending - Docs Sent to Customer','U55-5R3A','KBCDZ57CHR3E14576',''),
 (68,'On Hand','SSV75PHRC','KBCZ141CLSGH44148','Customer column: RENTAL FLEET.'),
 (69,'Unclear - See Original Status','SSV75PHRC','KBCZ141CCSGJ44375','Customer Jesse Memmot.'),
 (80,'On Hand','SVL65-2SHCC','KBCZ022CCTLE51711','Customer CEDAR HAVEN RANCH.'),
 (85,'Unclear - See Original Status','SVL75-3HFCC','KBCZ053CKS1L48798','Customer SILVER ROCK CONSTRUCTION.'),
 (86,'Pending - Final Signature','SVL75-3HFCC','KBCZ053CTS1K47810','Customer JAMES CLARKE.'),
 (87,'Dealer transfer','SVL75-3HFCC','KBCZ053CLS1M50920','Customer column: DEALER TRANSFER.'),
 (93,'On Hand','SVL75-3HCC','KBCZ053CCT1D54665','Same serial is also on St. George Equipment r58 (Pending - Sales Order).'),
]
for row,st,mo,so,det in spr2:
    add(I2,'Springville',f'Springville Equipment r{row}',mo,'',so,'','Springville',f'Our status: {st}. {det}{cav}'.strip())
stg2=[
 (14,'On Hand','KX040','12147','Sold Sheet r121 has serial KBC5Z63CJRZC12147 as R640R43, "SOLD: ECOLIFE PEST LLC BY RUSS" (2024). Our row may be mislabeled or a different unit.'),
 (23,'On Hand','KX040-4','54458','Notes: RENTAL UNIT. Sold Sheet r381 (RENTAL).'),
 (24,'On Hand','KX040-4','54696','Notes: RENTAL UNIT. Sold Sheet r324 (Converted to rental).'),
 (26,'On Hand','U35-4R3A','27791','Customer g and r body.'),
 (32,'On Hand','KX057-5R3A','KBCDZ37CJT3F25942',''),
 (33,'On Hand','KX057-5R3A','KBCDZ37CET3F25982',''),
 (37,'On Hand','R630/R640','\\','Serial is just "\\"; cannot be matched.'),
 (46,'On Hand','SCL1000','21577','Short serial.'),
 (47,'On Hand','SCL1000','','Serial blank; cannot be matched.'),
 (50,'Needs Review / Missing','SCL1000','21782','Customer column: SOLD.'),
 (53,'On Hand','SSV65PHRC','KBCZ131CJTGB28777',''),
 (55,'On Hand','SSV65PHRC','KBCZ131CVTGB28720',''),
 (58,'Pending - Sales Order','SVL75-3HCC','KBCZ053CCT1D54665','Customer PAUL R. GOOCH. Same serial is also on Springville Equipment r93 (On Hand).'),
 (59,'On Hand','SSV75PHRC','45383','Customer column: DEALER TRANSFER. Short serial.'),
 (60,'On Hand','SSV75PHRC','45396','Customer column: DEALER TRANSFER. Short serial.'),
 (63,'On Hand','SSV75PHRC','KBCZ141CCSGF43894','Customer column: DEALER TRANSFER.'),
 (71,'On Hand','SVL65-2HC','KBCZ021CKSLJ39891','Springville Equipment r82 shows the same serial as Sold (WASATCH EQUIP RENTAL, delivered 11-25-26).'),
 (79,'On Hand','SVL75-3HCC','KBCZ053CKS1M50859',''),
 (80,'On Hand','SVL75-3HCC','KBCZ053CJS1M49972',''),
 (82,'On Hand','SVL75-3HCC','KBCZ053CHT1D54663','Attachments say "Transf from Springville". Sold Sheet r2038: DEALER TRANSFER.'),
 (83,'On Hand','SVL75-3HCC','KBCZ053CES1H45246','Branch column says Sandy; customer "stg transfer". Its DCU 866226066480116 is also not on Kubota.'),
 (86,'Pending - Docs Sent to Customer','SVL97-3HTCC','KBCZ065CHT1H25209','Customer column: "Sold to:".'),
 (105,'On Hand','BX23S','c3606','Short serial.'),
 (106,'On Hand','BX23S','C3671','Short serial.'),
 (107,'On Hand','BX2680V-1','KBUC1CHRVS6AH9563',''),
 (112,'On Hand','BX2680V-1','KBUC1CHRHT6CJ1649',''),
 (117,'On Hand','LX2620HSD','KBUBFAHRCT1H21878','Customer NANCY WALSH.'),
 (119,'On Hand','LX2620HSDC','KBUBFAHCTT1B19679',''),
 (120,'Pending - Waiting on Customer Docs','LX2620HSDC','KBUBFAHCVT1C20034','Customer Joshua Dewey.'),
 (121,'On Hand','LX2620HSDC','KBUBFAHCPS1H17366',''),
 (125,'On Hand','LX3520HSDC','KBUBDAHCCT1C13203',''),
 (131,'On Hand','L3302HST','KBULVAHRPTGHF0342',''),
 (135,'Pending - Waiting on Attachments','L3902HST-1','29328','Incomplete row; short serial; customer Allan Staker.'),
 (140,'Pending - Waiting on Attachments','L4060HSTC-LE','KBUL5BHCVR8L54651','Sale Pending Brent Bullock. Sold Sheet r2153 says Sold.'),
 (156,'On Hand','MX5400HSTC','KBUL3BHCES8B36780','Customer DONALD GRADY.'),
 (157,'On Hand','MX5400HST','KBUL3BHRPR8F35014','Branch column says Sandy.'),
 (159,'On Hand','M5-111','74432','Short serial; customer Seamus Egan.'),
]
for row,st,mo,so,det in stg2:
    add(I2,'St. George',f'St. George Equipment r{row}',mo,'',so,'','St. George',f'Our status: {st}. {det}{cav}'.strip())
for tab,row,pn,ser,det in [
 ('Sandy Loose Attachments',726,'V5008','246487','Kubota Sandy lists V5008 246488 (on our Sandy Loose r725). This is a second V5008 one digit off; customer SUNPRO - 18196.'),
 ('St. George Loose Attachments',220,'BH70','B5709',''),
 ('St. George Loose Attachments',221,'BH77','G0473','Customer "Aaron Vazquez-Waiting for sub frame".'),
 ('St. George Loose Attachments',222,'BH77','F8991',''),
 ('St. George Loose Attachments',225,'BH92','C5185',''),
]:
    add(I2,tab.split(' ')[0] if 'St.' not in tab else 'St. George',f'{tab} r{row}',pn,'',ser,'','Sandy' if 'Sandy' in tab else 'St. George',f'Loose attachment marked On Hand. {det}{cav}'.strip())

# ---- 3 model
md=[
 ('Sandy','Sandy Equipment r33','KX040-5R1A','KX040-5R3A','KBCDZ18CVT3D17467',''),
 ('Sandy','Sandy Equipment r34','KX040-5R1A','KX040-5R3A','KBCDZ18CLT3D17469',''),
 ('Sandy','Sandy Equipment r35','KX040-5R1A','KX040-5R3A','KBCDZ18CKT3D17500',''),
 ('Sandy','Sandy Equipment r36','KX040-5R1A','KX040-5R3AP','KBCDZ18CKT3G18820',''),
 ('Sandy','Sandy Equipment r213','LX2620HSD','LX2620HSDC','KBUBFAHCLT1D20427',''),
 ('St. George','St. George Equipment r21','KX040-53A','KX040-5R3A','17915','Serial on ours is last 5 digits; Kubota full KBCDZ18CET3E17915.'),
 ('St. George','St. George Equipment r22','KX040-53A','KX040-5R3A','17985','Serial on ours is last 5 digits; Kubota full KBCDZ18CPT3F17985.'),
 ('St. George','St. George Equipment r149','L7060PRMC','L6070PRMC','KBULSDHCTT8B10604','Different model number (7 vs 6).'),
 ('St. George','St. George Equipment r160','M7040HSD12','M7060HDC12','KBUMFCDCJT8BA6920','Different model number and suffix.'),
 ('St. George','St. George Equipment r137','L3770DLXT','L3770DLXC','KBULSFHCHT8B10397','Suffix T vs C.'),
 ('St. George','St. George Equipment r138','L3770DLXT','L3770DLXC','KBULSFHCAT8C10786','Suffix T vs C.'),
]
for st,ours,mo,mk,so,det in md:
    add(I3m,st,ours,mo,mk,so,so if len(so)>6 else '',st,('Meaningful model difference. '+det).strip())
ab=[
 ('Sandy','Sandy Equipment r42','U55-5','U55-5R3A','KBCDZ57CCT3C16095'),
 ('Sandy','Sandy Equipment r43','U55-5','U55-5R3A','KBCDZ57CKT3D16131'),
 ('Sandy','Sandy Equipment r44','U55-5','U55-5R3A','KBCDZ57CCT3D16125'),
 ('Sandy','Sandy Equipment r50','KX080-5','KX080-5R3A','KBCDZ85CET3B13741'),
 ('Sandy','Sandy Equipment r51','KX080-5','KX080-5R3A','KBCDZ85CTT3B13757'),
 ('Sandy','Sandy Equipment r52','KX080-5','KX080-5R3A','KBCDZ85CCT3B13756'),
 ('Sandy','Sandy Equipment r53','KX080-5','KX080-5R3A','KBCDZ85CLT3C13917'),
 ('Sandy','Sandy Equipment r135','RTV-XG850-SLAS23','RTVXG850SLAS23','A5KH1RGNCPG050735'),
 ('Sandy','Sandy Equipment r204','B2301','B2301HSD-1','KBUB6AHRAT1G69073'),
 ('Sandy','Sandy Equipment r206','B2601HSD','B2601HSD-1','KBUB6BHRJT1H95127'),
 ('Sandy','Sandy Equipment r222','L3302HST','L3302HST-1','KBULVAHRPTGHF0468'),
 ('Sandy','Sandy Equipment r223','L3302HST','L3302HST-1','KBULVAHRTTGHF0467'),
 ('Sandy','Sandy Equipment r226','L3902HST','L3902HST-1','KBULVBHRTTGKF1607'),
 ('Sandy','Sandy Equipment r227','L3902HST','L3902HST-1','KBULVBHRTTGKF1557'),
 ('Sandy','Sandy Equipment r232','L6060HSTC-1','L6060HSTC','KBUL5FHCJR8B55669'),
 ('St. George','St. George Equipment r81','SVL75','SVL75-3HFCC','52460'),
 ('St. George','St. George Equipment r151','L6070PRMCWP','L6070PRMC-CWP','KBULSDHCJT8A10331'),
]
for st,ours,mo,mk,so in ab:
    add(I3m+' (abbreviated/format only)',st,ours,mo,mk,so,so if len(so)>6 else '',st,'Our model is a shortened or differently punctuated form of Kubota\'s; low priority.')

# ---- 3 store
add(I3s,'Springville','Sandy Equipment r232','L6060HSTC-1','L6060HSTC','KBUL5FHCJR8B55669','KBUL5FHCJR8B55669','Springville','Kubota lists this unit under Springville (dealer 57210); we have it on Sandy Equipment r232, On Hand. Its loader LA1055 C4266 is on the Kubota Springville report too and is in Sandy r232 Wholegood Attachments.')
add(I3s,'St. George','Sandy Equipment r198','BX23SLSB-R-1','BX23SLSB-R-1','KBUC1DHRLTGHD2770','KBUC1DHRLTGHD2770','St. George','Kubota lists this unit under St. George (dealer 57215); we have it on Sandy Equipment r198, On Hand, Sandy Front Lot.')
add(I3s,'St. George','Sandy Equipment r247 Wholegood Attachments; St. George Loose Attachments r168','LA1065A','LA1065A','G1496','G1496','St. George','Kubota lists loader LA1065A G1496 under St. George. We list it both in Sandy Equipment r247 Wholegood Attachments (MX6000HSTC KBUL3CHCKS8B29193) and on St. George Loose Attachments r168 ("In Shop, Use Next").')

# ---- 3 status
add(I3t,'Sandy','Sandy Equipment r95','SVL75-3HCC','SVL75-3HCC','KBCZ053CAT1A51718','KBCZ053CAT1A51718','Sandy','Our Status = Sold (Status Group Pending; original "Waiting Cust Docs"; customer AARROW LANDSCAPE). Kubota = AVAIL. Its DCU 866226066283502 is also Kubota AVAIL.')
add(I3t,'St. George','St. George Equipment r143','L4802HST','L4802HST','KBULMCHRHTGL17498','KBULMCHRHTGL17498','St. George','Our Status = On Hand, but Status Group = Sold and original status "Sold Not delivered" (counted 2026-12-03). Kubota = AVAIL. Our own columns conflict.')
add(I3t,'Sandy','Sandy Loose Attachments r655','LA435','LA435','F4475','F4475','Sandy','Our Status = "QTY 0 - Not On Hand". Kubota Sandy lists LA435 F4475 AVAIL (invoice 2026-11-19).')

# ---- 4 typos
add(I4,'Springville','Springville Equipment r22','KX040-5R3A','KX040-5R3A','KBCDZ18CHR3A15990','KBCDZ18CHT3A15990','Springville','One character off: R vs T in position 10. Same model and same store.')
add(I4,'Springville','Springville Equipment r3','K008-5','K008-5 (Kubota Sandy)','KBCAZ05CJR3A11884','KBCAZ05CJT3A11884','Sandy','One character off: R vs T. Kubota Sandy and our Sandy Equipment r3 both have KBCAZ05CJT3A11884, so Springville r3 may be a duplicate of the Sandy unit with a typo, or a separate unit. Needs a physical check.')
add(I4,'St. George','St. George Equipment r64','SSV75PHRC','SSV75P','KBCZ141CCSGF43807','KBCZ141CCSGF43877','St. George','One character off: 0 vs 7. Our St. George r62 already carries KBCZ141CCSGF43877, which matches Kubota. Both rows are marked DEALER TRANSFER or On Hand. Already on the Review tab.')
add(I4,'Sandy','Sandy Equipment r108 (Wholegood Attachments, SVL75-3HCC KBCZ053CAS1K48268)','DCU6770','DCU6770','8662260652949510','866226062949510','Sandy','Extra digit: ours has "6529" where Kubota has "629".')
add(I4,'Sandy','Sandy Equipment r29 (Wholegood Attachments, KX040-5R3A KBCDZ18CKT3C16845)','DCU6770','DCU6770','866266064387743','866226064387743','Sandy','One digit off: 6 vs 2.')

# ---- 5
add(I5,'Springville / St. George','Springville Equipment r82; St. George Equipment r71','SVL65-2HC','(not on any Kubota report)','KBCZ021CKSLJ39891','','','Springville r82 = Sold (WASATCH EQUIP RENTAL, delivered 11-25-26); St. George r71 = On Hand (Display).')
add(I5,'Springville / St. George','Springville Equipment r93; St. George Equipment r58','SVL75-3HCC','(not on any Kubota report)','KBCZ053CCT1D54665','','','Springville r93 = On Hand; St. George r58 = Pending - Sales Order (PAUL R. GOOCH).')

with open('/workspace/inventory-qc/KUBOTA_COMPARE_2026-12-07.csv','w',newline='') as f:
    w=csv.writer(f)
    w.writerow(['Issue','Store','Our tab and row','Model (ours)','Model (Kubota)','Serial (ours)','Serial (Kubota)','Kubota report','Detail'])
    w.writerows(R)
from collections import Counter
c=Counter((r[0],r[1]) for r in R)
for k_,v in sorted(c.items()): print(v,k_)
print(len(R))
