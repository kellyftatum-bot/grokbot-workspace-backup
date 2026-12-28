import openpyxl,sys
from openpyxl.worksheet.formula import ArrayFormula
def v(x):
    if isinstance(x,ArrayFormula): return ('AF',x.ref,x.text)
    return x
pa=sys.argv[1]; pb=sys.argv[2]
A=openpyxl.load_workbook(pa,read_only=True); B=openpyxl.load_workbook(pb,read_only=True)
for t in A.sheetnames:
    if t not in B.sheetnames: print('missing in b',t); continue
    n=0
    for ra,rb in zip(A[t].iter_rows(values_only=True),B[t].iter_rows(values_only=True)):
        if len(ra)!=len(rb): n+=1
        for x,y in zip(ra,rb):
            if v(x)!=v(y): n+=1
    if n: print(t,n)
print('done')
