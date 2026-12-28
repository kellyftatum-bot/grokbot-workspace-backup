exec(open('/workspace/kubota-orders/cmp.py').read())
def match(old,new):
    Oo=defaultdict(list); No=defaultdict(list)
    for r in old: Oo[r['Order#']].append(r)
    for r in new: No[r['Order#']].append(r)
    pairs=[];dropped=[];added=[]
    for o in set(Oo)|set(No):
        a=sorted(Oo.get(o,[]),key=lambda r:r['_row']); b=sorted(No.get(o,[]),key=lambda r:r['_row'])
        # exact line#+model
        usedb=set()
        rem_a=[]
        idxb=defaultdict(list)
        for j,r in enumerate(b): idxb[(r['Order Line #'],r['Model'])].append(j)
        for r in a:
            cands=[j for j in idxb.get((r['Order Line #'],r['Model']),[]) if j not in usedb]
            if cands: usedb.add(cands[0]); pairs.append((r,b[cands[0]],'line+model'))
            else: rem_a.append(r)
        rem_b=[b[j] for j in range(len(b)) if j not in usedb]
        # by model, same occurrence order
        idxm=defaultdict(list)
        for j,r in enumerate(rem_b): idxm[r['Model']].append(j)
        usedm=set(); 
        for r in rem_a:
            cands=[j for j in idxm.get(r['Model'],[]) if j not in usedm]
            if cands: usedm.add(cands[0]); pairs.append((r,rem_b[cands[0]],'model-only(line# shifted)'))
            else: dropped.append(r)
        added+= [rem_b[j] for j in range(len(rem_b)) if j not in usedm]
    return pairs,dropped,added
