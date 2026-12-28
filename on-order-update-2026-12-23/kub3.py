exec(open('kub2.py').read().split("print('same'")[0])
newt=[n for n in N if (n['Order'],n['Model']) not in tg]
print('new-key lines',len(newt))
for st in sorted(set(n['Status'] for n in newt)):
    L=[n for n in newt if n['Status']==st]
    print(st,len(L),collections.Counter(n['Branch'] for n in L), 'orders',len(set(n['Order'] for n in L)))
print('Production Started all', [(n['row'],n['Branch'],n['Order'],n['Model'],n['Qty'], (n['Order'],n['Model']) in tg) for n in N if n['Status']=='Production Started'])
print('orders of new included lines:')
for n in newt:
    if n['Status'] in INCL: print(' ',n['row'],n['Branch'],n['Order'],n['line'],n['Type'],n['Model'],n['Qty'],n['Status'],n['OrderDate'],n['Est'],n['PO'])
# order numbers on tab?
torders=set(t['Order'] for t in T)
print('new included lines whose ORDER is on tab:', [(n['Order'],n['Model']) for n in newt if n['Status'] in INCL and n['Order'] in torders])
print('branch None new', [n for n in N if not n['Branch']])
