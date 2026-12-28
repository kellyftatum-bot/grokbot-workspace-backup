SLACK=60
CUR={'Cyprus Mortgage': '30th', 'Sentinel': '30th', 'Protective Life - Kelly': '30th', 'Peacock TV': '30th', 'Affirm/Shop Pay - 1st pmt of month': '30th', 'Pets Best': '30th', 'Guild Mortgage': '30th', 'Megaplex': '5th', 'Testosterone': '5th', 'HBO': '5th', 'Sons of Norway': '5th', 'NFL': '5th', 'Vivint': '5th', 'Fortiva': '5th', 'GoodLeap - Solar': '5th', 'Enbridge Gas': '5th', 'Savings Account (Sinking Funds)': '5th', 'Disney+ ESPN': '5th', 'Granger Hunter': '5th', 'HeyGen': '5th', 'Cyprus Credit': '15th', 'Cyprus Truck': '15th', 'Grok / X Subscription': '15th', 'ESPN': '15th', 'Quantum Fiber': '15th', 'Protective Life - Jason': '15th', 'Rocky Mountain Power': '15th', 'Starlink': '15th', 'Affirm/Shop Pay - 2nd pmt of month': '15th', 'Service Financial': '15th', 'Chicken Feed': '15th', 'MMA - Level 8': '15th', 'Trash': '15th', 'GoodLeap - Siding': '20th', 'AT&T Wireless - first bill': '20th', 'AT&T Wireless': '20th', 'M&T': '20th', 'Amazon Digital Services': '20th'}
import numpy as np, json
from scipy.optimize import milp, LinearConstraint, Bounds
PAYS=['30th','5th','15th','20th']; INC={'30th':4000,'5th':1600,'15th':4000,'20th':1600}; ARR={'30th':0,'5th':5,'15th':15,'20th':20}
FIX=835
# name, amount, due, autopay, months active (N=Nov,D=Dec,O=ongoing)
B=[('Cyprus Mortgage',945.94,1,'Yes','NDO'),('Sentinel',34.54,1,'Yes','NDO'),('Protective Life - Kelly',62.86,1,'Yes','NDO'),('Peacock TV',3.22,1,'Yes','NDO'),
('Affirm/Shop Pay - 1st pmt of month',105.06,3,'Yes','ND'),('Pets Best',40.53,4,'Yes','NDO'),('Guild Mortgage',1691.06,6,'Yes','NDO'),
('Megaplex',35,5,'Yes','NDO'),('Testosterone',0,5,'No','NDO'),('HBO',19.87,6,'Yes','NDO'),('Sons of Norway',32.55,8,'Yes','NDO'),('NFL',16.11,8,'Yes','NDO'),
('Vivint',53.65,10,'Yes','NDO'),('Fortiva',14.83,13,'Yes','NDO'),('GoodLeap - Solar',75.48,14,'Yes','NDO'),('Enbridge Gas',50,15,'Yes','NDO'),
('Savings Account (Sinking Funds)',0,15,'No','NDO'),('Disney+ ESPN',38.67,16,'Yes','NDO'),('Granger Hunter',78.54,25,'Yes','NDO'),('HeyGen',55,30,'Yes','NDO'),
('Cyprus Credit',500,15,'No','NDO'),('Cyprus Truck',898.42,15,'Yes','NDO'),('Grok / X Subscription',100,15,'Yes','NDO'),('ESPN',0,16,'No','NDO'),
('Quantum Fiber',100,16,'Yes','NDO'),('Protective Life - Jason',63.45,17,'Yes','NDO'),('Rocky Mountain Power',65,17,'Yes','NDO'),('Starlink',10,18,'Yes','NDO'),
('Affirm/Shop Pay - 2nd pmt of month',105.06,17,'Yes','ND'),('Service Financial',177,20,'No','NDO'),('Chicken Feed',100,20,'No','NDO'),
('MMA - Level 8',216.80,23,'Yes','NDO'),('Trash',37,29,'Yes','NDO'),('GoodLeap - Siding',120.05,21,'Yes','NDO'),('AT&T Wireless - first bill',447.79,22,'Yes','N'),
('AT&T Wireless',307.24,22,'Yes','DO'),('M&T',437.13,25,'Yes','NDO'),('Amazon Digital Services',23.63,27,'Yes','NDO')]
def elig(due): return [p for p in PAYS if ARR[p]<=due]
def natural(due): return max(elig(due), key=lambda p:ARR[p])
nb=len(B); P=len(PAYS)
idx=lambda b,p: b*P+p
nv=nb*P+1  # last = t
cons=[];lb=[];ub=[]
# each bill assigned once
for b in range(nb):
    row=np.zeros(nv)
    for p in range(P): row[idx(b,p)]=1
    cons.append(row);lb.append(1);ub.append(1)
bnd_lo=np.zeros(nv); bnd_hi=np.ones(nv); bnd_hi[-1]=np.inf; bnd_lo[-1]=-np.inf
for b,(n,a,d,au,m) in enumerate(B):
    for p,pn in enumerate(PAYS):
        if pn not in elig(d): bnd_hi[idx(b,p)]=0
# leftover_{m,p} >= t*income_p   ->  sum a x - ... 
for mo in 'NDO':
    for p,pn in enumerate(PAYS):
        row=np.zeros(nv)
        for b,(n,a,d,au,m) in enumerate(B):
            if mo in m: row[idx(b,p)]=a
        row[-1]=1
        cons.append(row);lb.append(-np.inf);ub.append(INC[pn]-FIX)
ia=[b for b in range(nb) if B[b][0]=='AT&T Wireless - first bill'][0]; ib=[b for b in range(nb) if B[b][0]=='AT&T Wireless'][0]
for p in range(P):
    row=np.zeros(nv); row[idx(ia,p)]=1; row[idx(ib,p)]=-1; cons.append(row); lb.append(0); ub.append(0)
def solve(obj,extra=[]):
    A=np.array(cons+[e[0] for e in extra]); L=lb+[e[1] for e in extra]; U=ub+[e[2] for e in extra]
    integ=np.ones(nv); integ[-1]=0
    r=milp(obj,constraints=LinearConstraint(A,L,U),integrality=integ,bounds=Bounds(bnd_lo,bnd_hi))
    return r
c=np.zeros(nv); c[-1]=-1
r=solve(c); tstar=r.x[-1]; print('max min ratio',tstar)
# stage 2: keep t >= tstar-0.01, minimize moves weighted (moves away from natural paycheck), prefer fewer days early
c2=np.zeros(nv)
for b,(n,a,d,au,m) in enumerate(B):
    for p,pn in enumerate(PAYS):
        if pn!=CUR[n]: c2[idx(b,p)]=1+a/5000
row=np.zeros(nv); row[-1]=1
r2=solve(c2,[(row,tstar-SLACK,np.inf)])
x=r2.x
assign={B[b][0]:PAYS[p] for b in range(nb) for p in range(P) if x[idx(b,p)]>0.5}
for mo in 'NDO':
    out=[]
    for pn in PAYS:
        s=sum(a for (n,a,d,au,m) in B if mo in m and assign[n]==pn)
        out.append((pn,round(s,2),round(INC[pn]-FIX-s,2)))
    print(mo,out)
for (n,a,d,au,m) in B:
    if assign[n]!=CUR[n]: print('MOVED',n,a,'due',d,CUR[n],'->',assign[n],au)
json.dump(assign,open('assign.json','w'),indent=1)
