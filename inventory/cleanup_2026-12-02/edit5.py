import openpyxl,collections,json
wb=openpyxl.load_workbook('copy_sorted_check.xlsx')
TABS={'Sandy Equipment':dict(loc=2,mod=3,st=5,sg=6,sal=8,cust=9,notes=10,orig=22),
 'Springville Equipment':dict(loc=2,mod=3,st=5,sg=6,sal=8,cust=9,notes=10,orig=22),
 'St. George Equipment':dict(loc=2,mod=3,st=5,sg=6,sal=8,cust=9,notes=10,orig=22),
 'Sandy Loose Attachments':dict(loc=2,st=9,sg=10,sal=11,cust=12,notes=13,orig=19,part=4),
 'Springville Loose Attachments':dict(loc=2,st=9,sg=10,sal=11,cust=12,notes=13,orig=19,part=4),
 'St. George Loose Attachments':dict(loc=2,st=9,sg=10,sal=11,cust=12,notes=13,orig=19,part=4),
 'All Inventory':dict(loc=2,mod=3,st=5,sg=6,sal=8,cust=9,notes=10,src=15,srow=16),
 'All Attachments':dict(loc=2,st=8,sg=9,sal=10,cust=11,notes=12,src=14,srow=15,part=4)}
if __name__=='__main__':
  cnt=collections.Counter()
  for t,c in TABS.items():
    ws=wb[t]
    for r in range(2,ws.max_row+1):
        for k in ('loc','mod','sal'):
            if k in c:
                v=ws.cell(r,c[k]).value
                if v not in (None,''): cnt[(k,v)]+=1
  for k,v in sorted(cnt,key=lambda x:(x[0],str(x[1]).lower())): print(k,repr(v),cnt[(k,v)])
