import openpyxl,warnings,sys
warnings.filterwarnings('ignore')
a=openpyxl.load_workbook(sys.argv[1],data_only=True)
b=openpyxl.load_workbook(sys.argv[2],data_only=True)
shift={'Sandy Loose Attachments':4,'Springville Loose Attachments':4,'St. George Loose Attachments':4,'Used Equipment':2}
tot=0
for n in a.sheetnames:
    if n not in b.sheetnames: print('MISSING',n); continue
    wa,wb_=a[n],b[n]; k=shift.get(n)
    diffs=0
    ra=list(wa.iter_rows(values_only=True)); rb=list(wb_.iter_rows(values_only=True))
    if len(ra)!=len(rb): print(n,'rows',len(ra),len(rb))
    for i,(x,y) in enumerate(zip(ra,rb),start=1):
        x=list(x); y=list(y)
        if k is not None:
            if y[k] not in (None,'') and not (isinstance(y[k],str)): pass
            yy=y[:k]+y[k+1:]
            xx=x
            if len(yy)>len(xx): yy=yy[:len(xx)]
            if len(xx)>len(yy): xx=xx[:len(yy)]
        else:
            xx,yy=x,y
        if xx!=yy:
            diffs+=1
            if diffs<=3: print(' DIFF',n,i,[ (p,q) for p,q in zip(xx,yy) if p!=q][:3])
    print(n,'diff rows',diffs)
