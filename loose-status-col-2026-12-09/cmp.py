import openpyxl,warnings
warnings.filterwarnings('ignore')
b=openpyxl.load_workbook('sheet_before.xlsx',data_only=True)
a=openpyxl.load_workbook('sheet_after.xlsx',data_only=True)
loose={'Sandy Loose Attachments','Springville Loose Attachments','St. George Loose Attachments'}
def rows(ws): return [[c for c in r] for r in ws.iter_rows(values_only=True)]
print([w.title for w in a][:3], len(a.sheetnames)==len(b.sheetnames))
for ws in b:
    wa=a[ws.title]; rb=rows(ws); ra=rows(wa)
    if ws.title in loose:
        # reorder before: K to position 2
        exp=[]
        for r in rb:
            r=list(r)+[None]*(21-len(r)) if len(r)<21 else list(r)
            exp.append([r[0],r[10]]+r[1:10]+r[11:])
        act=[ (list(r)+[None]*21)[:len(exp[0])] for r in ra]
        diff=[(i+1) for i,(x,y) in enumerate(zip(exp,act)) if x!=y]
        print(ws.title,'rows',len(rb),len(ra),'diff rows',len(diff),diff[:5], 'hdr',act[0][:4])
    else:
        d=[(i+1) for i,(x,y) in enumerate(zip(rb,ra)) if list(x)!=list(y)]
        print(ws.title,len(rb),len(ra),'diff',len(d),d[:5])
