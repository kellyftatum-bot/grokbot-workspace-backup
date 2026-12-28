import json, collections
L=json.load(open("leads.json"))
days=[("21","Mon Nov 16"),("22","Tue Nov 17"),("23","Wed Nov 18"),("24","Thu Nov 19"),("25","Fri Nov 20"),("26","Mon Nov 23"),("27","Tue Nov 24"),("28","Wed Nov 25")]
D=[[] for _ in days]
forced={"Salt Lake Monument LLC":0,"Hans Monuments":5,"Drywall Dynamics":7,"Candelaria Services Handyman":0,"The Handyman (No Slack Construction)":3}
for x in L:
    if x["name"] in forced: D[forced[x["name"]]].append(x)
cnt=collections.Counter(x["group"] for x in L)
rest=[x for x in L if x["name"] not in forced]
rest.sort(key=lambda x:-cnt[x["group"]])  # stable: keeps list order inside groups
for x in rest:
    cands=[i for i in range(len(days)) if len(D[i])<8 and all(y["group"]!=x["group"] for y in D[i])]
    i=min(cands,key=lambda i:(len(D[i]),i))
    D[i].append(x)
for i,(n,d) in enumerate(days):
    gs=[y["group"] for y in D[i]]; assert len(gs)==len(set(gs)) and len(gs)<=8
    print(n,d,len(D[i]),[y["name"] for y in D[i]])
json.dump([[n,d,D[i]] for i,(n,d) in enumerate(days)],open("days.json","w"),ensure_ascii=False,indent=1)
