import openpyxl, collections
new=openpyxl.load_workbook('BEC_Inventory_Tracker.xlsx'); old=openpyxl.load_workbook('/workspace/scratch/tracker_pre_noqty.xlsx')
print(new.sheetnames)
for t in ['Equipment','On Order','Compatibility','Compat Detail','Compat Map','Used','Sold - Still Listed','Issues','Equipment Master']:
    a=[r for r in new[t].iter_rows(values_only=True)]; b=[r for r in old[t].iter_rows(values_only=True)]
    print(t,'identical' if a==b else 'DIFF %d vs %d rows'%(len(a),len(b)))
# Attachments: same except 3 new cols
A=list(new['Attachments'].iter_rows(values_only=True)); B=list(old['Attachments'].iter_rows(values_only=True))
H=list(A[0]); idx=[i for i,h in enumerate(H) if h not in ('Vendor','Vendor Confidence','Vendor Basis')]
print('Attachments minus vendor cols identical:', [tuple(r[i] for i in idx) for r in A]==B, H.index('Vendor'))
d=[dict(zip(H,r)) for r in A[1:]]
c=collections.Counter(); cq=collections.Counter()
for x in d:
    if x['Qty Counted']: cq[(x['Vendor Confidence'])]+=x['Qty Counted']
print('on-hand units by confidence',cq)
bm=new['Bucket Master']
for r in range(bm.max_row,2,-1):
    if str(bm.cell(r,1).value).startswith('TOTAL'): print('BM total formulas row',r,[bm.cell(r,c).value for c in range(7,9)]); tr=r;break
tot=[0]*6
for r in range(3,tr):
    if bm.cell(r,5).value and bm.cell(r,13).value=='Y':
        for j in range(6):
            v=bm.cell(r,7+j).value; tot[j]+=v if isinstance(v,(int,float)) else 0
print('BM computed totals',tot)
S=new['Summary']
for r in range(1,S.max_row+1):
    v=S.cell(r,1).value
    if v and ('vendor x location' in str(v) or str(v) in ('Werk-Brau','Land Pride','Kubota','Ambiguous','Not determined','TOTAL')):
        print(r,[S.cell(r,c).value for c in range(1,10)])
fl=new['Masters - Flags']
print(collections.Counter(fl.cell(r,3).value for r in range(2,fl.max_row+1)))
