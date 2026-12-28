import openpyxl,json,re,ast
LM={'Sandy K LLC/Sandy':'Sandy','Sandy K LLC/Springville':'Springville','Sandy K LLC/St George':'St. George'}
R=json.load(open('/workspace/inventory/rimss_models_2026-10-20.json'))['entries']
BW={e['wgid']:e for e in R}
rn=lambda s:re.sub(r'[^A-Z0-9]','',str(s).upper())
BS={}
for e in R: BS.setdefault(rn(e['serial']),[]).append(e)
wb=openpyxl.load_workbook('/workspace/inventory/BEC_Inventory_Tracker.xlsx',read_only=True)
iss=list(wb['Issues'].iter_rows(values_only=True))[1:]
F={}  # key (loc,serial) -> row dict
def add(loc,ser,old,new,e,note=''):
    F[(loc,rn(ser))]=dict(store=loc,tser=ser,told=old,rser=e['serial'],rmod=new,rloc=LM.get(e['location'],e['location']),wgid=e['wgid'])
for r in iss:
    t=str(r[2])
    m=re.match(r'Model set from RIMSS \(Wholegoods said (.*)\)$',t)
    if m:
        w=re.search(r'WGID (\d+)',r[6]).group(1);add(r[3],r[5],m.group(1),r[4],BW[w])
    elif t.startswith('RIMSS model not used'):
        w=re.search(r'WGID (\d+)',r[6]).group(1);rm=re.search(r'says model (\S+);',r[6]).group(1)
        add(r[3],r[5],r[4],'%s (RIMSS lists %s)'%(r[4],rm),BW[w])
    elif t.startswith('Duplicate row removed'):
        e=BS[rn(r[5])][0];F[('Springville-dup',rn(r[5]))]=dict(store=r[3],tser=r[5],told='KX018-4R1 / SVL75 (duplicate row - removed)',rser=e['serial'],rmod=r[4],rloc=LM[e['location']],wgid=e['wgid'])
spell=[ast.literal_eval(l.split('serial: ',1)[1]) for l in open('/tmp/b.log') if l.startswith('  serial: ')]
ns=0
for tab,loc,old,new in spell:
    k=(loc,rn(new))
    if k in F: F[k]['tser']=old
    else:
        c=[e for e in BS[rn(new)] if LM.get(e['location'])==loc] or BS[rn(new)]
        e=c[0];ns+=1
        F[k]=dict(store=loc,tser=old,told=e['model'] if False else None,rser=e['serial'],rmod=None,rloc=LM.get(e['location']),wgid=e['wgid'],tab=tab)
# fill model for spelling-only from tracker
for t in ('Equipment','Attachments'):
    rows=list(wb[t].iter_rows(values_only=True));h=rows[0];mi=h.index('Model') if 'Model' in h else h.index('Part #');si=h.index('Serial (parsed)') if 'Serial (parsed)' in h else None
    for r in rows[1:]:
        if not r[0]: continue
        for col in [i for i,x in enumerate(h) if x and 'Serial' in str(x)]:
            k=(r[1],rn(r[col]))
            if k in F and F[k]['rmod'] is None: F[k]['told']=F[k]['rmod']=r[mi]
# K7426
for s in ('K7426-5001','K7426-5002','K7426-5003'):
    e=[x for x in BS[rn(s)] if x['model']=='K7426'][0];o=[x for x in BS[rn(s)] if x['model']!='K7426'][0]
    F[('Sandy',rn(s))]=dict(store='Sandy',tser=s,told='K7426',rser=s,rmod='K7426 (RIMSS also has %s rec. %s)'%(o['model'],o['wgid']),rloc='Sandy',wgid=e['wgid'])
for k,v in F.items():
    if v['rmod'] is None or v['told'] is None: print('MISSING',k,v)
print(len(F),'spelling-only',ns)
json.dump(list(F.values()),open('/tmp/fixed.json','w'),default=str)
