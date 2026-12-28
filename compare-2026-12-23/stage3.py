import json, collections, csv
out=json.load(open('stage2.json'))
by={x['line']:x for x in out}
issues=collections.defaultdict(list)   # line -> list of issue ids

def add(lines, iid):
    for l in lines: issues[l].append(iid)

# A sold sheet
add([x['line'] for x in out if x['result']=='On Sold Sheet only'], 'A')
# B other store
add([13,103,120,320,183,159,164], 'B')
# C not found / possible
add([x['line'] for x in out if x['result']=='Not found'], 'C')
add([x['line'] for x in out if x['result']=='Possible match'], 'D')
# E duplicates
add([267,155,156,157,158,162], 'E')
# F model/serial
add([3], 'F')
add([100,102,105,106], 'G')
# H past due
add([x['line'] for x in out if x['days_to_due']<0], 'H')
# I due within 14 days
add([x['line'] for x in out if 0<=x['days_to_due']<=14], 'I')
# J customer / pending on sheet but Kubota AVAIL
J=[x['line'] for x in out if x['result']=='Found' and (x['sheet_status'].startswith('Pending') or x['sheet_status']=='Quoted' or x['customer'].upper() in ('OKLAND CONST','BRAD REYNOLDS','JORDAN SCHOOL DISTRICT','INTERMOUNTAIN HEALTH','ADAIR LANDSCAPE','HARWARD EQUIPMENT RENTAL','SJ LANDSCAPE','KELLY WALKER'))]
add(J,'J')
# K holds / transfers
add([x['line'] for x in out if x['sheet_status']=='Hold - do not sell'],'K')
add([x['line'] for x in out if x['sheet_status']=='Branch Transfer' or 'SPRINGVILLE' in (x['customer']+' '+x['notes']).upper()],'L')
# M count issues
add([147,161,148,134,141,144,149,153,154,330,331],'M')
# stale inventoried
stale=[x['line'] for x in out if x['tab'] and x['tab']!='Sold Sheet' and x['inventoried_date'] and x['inventoried_date']<'2026-12-01']
print('stale',stale)
add(stale,'N')
print('J',J)
for x in out:
    x['issues']=issues.get(x['line'],[])
json.dump(out,open('stage3.json','w'),indent=1)
print(collections.Counter(i for x in out for i in x['issues']))
print('items with any issue', sum(1 for x in out if x['issues']))
print('attention excl due-soon/transfer?', )
