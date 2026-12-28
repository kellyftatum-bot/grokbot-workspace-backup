import subprocess,re,glob,json
out={}
for f in sorted(glob.glob('eobs/*.pdf')):
    t=subprocess.run(['pdftotext','-layout',f,'-'],capture_output=True,text=True).stdout
    L=[l for l in t.split('\n') if l.strip()]
    lines=[];rem={};tot=None;acc=[]
    for i,l in enumerate(L):
        m=re.match(r'\s*(\d+)\.\s+(\d\d/\d\d/\d{4})\s+([\d,.\s]+)$',l)
        if m:
            nums=re.findall(r'[\d,]+\.\d\d',m.group(3))
            d=L[i+1].strip(); mm=re.match(r'(\S+?):\s*(.*?)\s{2,}(.*)$',d) or re.match(r'(\S+?):\s*(.*)$',d)
            lines.append(dict(n=m.group(1),date=m.group(2),nums=nums,code=mm.group(1) if mm else d,desc=(mm.group(2) if mm else ''),rem=(mm.group(3).split()[-1] if mm and mm.lastindex==3 else '')))
        m=re.match(r'\s*\d+\.\s+([A-Z0-9]{3})\s{2,}(.*)',l)
        if m: rem[m.group(1)]=m.group(2).strip()
        if 'TOTALS:' in l: tot=re.findall(r'[\d,]+\.\d\d',l)
        if 'TOTAL MEMBER' in l or 'OUT-OF-POCKET MAX' in l or 'DEDUCTIBLE:' in l: acc.append(re.sub(r'\s+',' ',l.strip()))
        if re.search(r'\$[\d,]+\.\d\d\s*$',l) and 'RESPONS' in L[i-1]: acc.append('OWE '+l.strip())
        for k in ['PATIENT ','SERVICE PROVIDER','NETWORK']:
            pass
    pat=re.search(r'PATIENT\s+(.+)',t).group(1).strip()
    out[f]=dict(patient=pat,lines=lines,rem=rem,tot=tot,acc=acc)
json.dump(out,open('eobs.json','w'),indent=1)
for f,v in out.items():
    print('==',f,v['patient'],'TOT',v['tot'])
    for x in v['lines']: print('  ',x['n'],x['code'],x['desc'][:40],x['nums'],x['rem'])
    for k,r in v['rem'].items(): print('   R',k,r[:110])
    for a in v['acc']: print('   A',a)
