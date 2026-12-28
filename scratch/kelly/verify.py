import openpyxl, collections
new=openpyxl.load_workbook('BEC_Inventory_Tracker.xlsx'); old=openpyxl.load_workbook('/workspace/scratch/tracker_pre_kelly.xlsx')
for t in ['Equipment','On Order','Compatibility','Compat Detail','Compat Map','Used','Sold - Still Listed','Issues','Equipment Master']:
    a=[r for r in new[t].iter_rows(values_only=True)]; b=[r for r in old[t].iter_rows(values_only=True)]
    print(t,'identical' if a==b else 'DIFF %d vs %d rows'%(len(a),len(b)))
A=list(new['Attachments'].iter_rows(values_only=True)); B=list(old['Attachments'].iter_rows(values_only=True))
HA=list(A[0]); HB=list(B[0])
ia=[i for i,h in enumerate(HA) if h not in ('Vendor','Vendor Confidence','Vendor Basis')]; ib=[i for i,h in enumerate(HB) if h not in ('Vendor','Vendor Confidence','Vendor Basis')]
print('Attachments minus vendor cols identical:', [tuple(r[i] for i in ia) for r in A]==[tuple(r[i] for i in ib) for r in B], HA[HA.index('Description'):HA.index('Description')+3])
d=[dict(zip(HA,r)) for r in A[1:]]
cq=collections.Counter()
for x in d:
    if x['Qty Counted']: cq[x['Vendor']]+=x['Qty Counted']
print('on-hand units by vendor',cq, sum(cq.values()))
bm=new['Bucket Master']
for r in range(bm.max_row,2,-1):
    if str(bm.cell(r,1).value).startswith('TOTAL'): print('BM total formula',bm.cell(r,7).value); tr=r;break
tot=[0]*6; alltot=[0]*6; nd=0
for r in range(3,tr):
    if bm.cell(r,5).value:
        for j in range(6):
            v=bm.cell(r,7+j).value; v=v if isinstance(v,(int,float)) else 0
            alltot[j]+=v
            if bm.cell(r,13).value=='Y': tot[j]+=v
        if bm.cell(r,13).value!='Y': nd+=1
print('BM computed totals (Y)',tot,'OH',tot[0]+tot[2]+tot[4],'OO',tot[1]+tot[3]+tot[5],'| all rows',alltot,'| non-Y rows',nd)
S=new['Summary']; on=False
for r in range(1,S.max_row+1):
    v=S.cell(r,1).value
    if v and 'vendor x location' in str(v): on=True
    if on and v: print(r,[S.cell(r,c).value for c in range(1,10)])
    if on and v=='TOTAL': break
fl=new['Masters - Flags']
c=collections.Counter(fl.cell(r,3).value for r in range(2,fl.max_row+1)); print(sum(c.values()),c)
