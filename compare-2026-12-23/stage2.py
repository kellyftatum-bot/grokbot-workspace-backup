import json, re
out=json.load(open('stage1.json'))
SOLD = {
 1709: dict(store='Sandy', location='Yard', sheet_status='Sold Not delivered', customer='TYRELL NISH (CASH SALE)', mounted_on='KX057-5R3A KBCDZ37CCS3F23195', salesman='RANDY'),
 2228: dict(store='Sandy', location='Overflow', sheet_status='Sold', customer='BRISKY RIDGE CONST.', mounted_on='SVL75-3HFWVRCC KBCZ053CVT1H59112'),
 1913: dict(store='Sandy', location='Overflow', sheet_status='(Sold Sheet, no sale status)', customer='', mounted_on='SVL65-2SHFWRCC KBCZ022CCSLJ50111'),
 1862: dict(store='Sandy', location='Overflow', sheet_status='Delivered', customer='Cedar Ridge Homes (Cash sale)', mounted_on='KX057-5 23141'),
 2237: dict(store='Sandy', location='Overflow', sheet_status='On Hand (FastField: SOLD)', customer='BEN ARATA', mounted_on='SVL75-3HFWVRCC KBCZ053CAT1H59113'),
 2240: dict(store='Sandy', location='Front Lot', sheet_status='Sold', customer='JONAS NAJAR', mounted_on='SVL75-3HCC KBCZ053CAT1A51685'),
 2219: dict(store='Sandy', location='Front Lot', sheet_status='On Hand', customer='SPRINKLER PROFESSIONALS', mounted_on='SVL97-3HCC KBCZ065CHT1C21808'),
 2238: dict(store='Sandy', location='Front Lot', sheet_status='Pending - Final Signature', customer='Overland Property Holdings', mounted_on='SVL75-3HCC KBCZ053CPT1D54734'),
 2241: dict(store='Sandy', location='Overflow', sheet_status='Sold', customer='BOWMAN EXCAVATING', mounted_on='SVL75-3HFWVRCC KBCZ053CCT1J60318'),
 2242: dict(store='Sandy', location='Overflow', sheet_status='Sold', customer='Zach Whitchurch', mounted_on='SVL75-3HCC KBCZ053CHS1M50854'),
 1663: dict(store='Springville', location='NORTH LOT', sheet_status='SHIPPED', customer='LMS', mounted_on=''),
 1949: dict(store='', location='', sheet_status='(Sold Sheet)', customer='John M.', mounted_on=''),
 2148: dict(store='Sandy', location='Overflow', sheet_status='Delivered', customer='slc school district', mounted_on=''),
 2239: dict(store='Sandy', location='Done Line', sheet_status='On Hand', customer='SOUTHERN UTAH UNIVERSITY', mounted_on=''),
 2236: dict(store='Sandy', location='Overflow', sheet_status='On Hand', customer='SJ Landscape (Sold)', mounted_on=''),
 2004: dict(store='Springville', location='ALLEY', sheet_status='sold Not Delivered', customer='LMS Landscaping (RTO)', mounted_on=''),
}
for x in out:
    if x['tab']=='Sold Sheet':
        x.update(SOLD[x['row']])
    if x['line'] in (9,19):
        x['mounted_on'] = {9:'SVL75-3HCC KBCZ053CAS1K48268',19:'KX040-5R3A KBCDZ18CKT3C16845'}[x['line']]
json.dump(out,open('stage2.json','w'),indent=1)
import collections
print(collections.Counter(x['result'] for x in out))
for x in out:
    if x['result']!='Found' or x['store']!='Sandy' or (x['branch'] and x['branch']!='Sandy'):
        print(x['line'],x['model'],x['serial'],'|',x['result'],'|',x['tab'],x['row'],'|',x['store'],'|',x['branch'],'|',x['location'],'|',x['sheet_status'],'|',x['customer'],'|',x['mounted_on'])
