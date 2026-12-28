import json,re
c=json.load(open('cols.json'))
def sub(f,r): return re.sub(r'(?<![\$A-Za-z0-9])([A-S])2(?![0-9])',lambda m:m.group(1)+str(r),f)
for col in 'JKLMNOQ':
    vals=[[sub(c[col],r)] for r in range(2,213)]
    json.dump(vals,open(f'vals_{col}.json','w'))
print(sub(c['J'],5))
