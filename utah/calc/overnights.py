# Estimate of Jason's annual overnights under the DRAFT schedule (not statutory).
# Night of date d = the overnight that begins on d.
import datetime as dt
D=dt.date; td=dt.timedelta
def nth_weekday(y,m,wd,n):  # wd Mon=0..Sun=6
    d=D(y,m,1); d+=td((wd-d.weekday())%7); return d+td(7*(n-1))
def last_weekday(y,m,wd):
    d=D(y,m+1,1)-td(1) if m<12 else D(y,12,31); return d-td((d.weekday()-wd)%7)
def thanksgiving(y): return nth_weekday(y,11,3,4)
def mothers(y): return nth_weekday(y,5,6,2)
def fathers(y): return nth_weekday(y,6,6,3)
def mon_holidays(y): return [nth_weekday(y,1,0,3),nth_weekday(y,2,0,3),last_weekday(y,5,0),nth_weekday(y,9,0,1)]
REF=D(2027,4,2)  # arbitrary reference Friday; phase 0 = Jason has REF weekend
def jason_weekend_friday(fri,phase): return (((fri-REF).days//7)%2)==phase
def owner_map(y,phase,xmas_overnight=True,tg_dismiss_tue=False,ext_301=False):
    nights={}
    d=D(y,1,1)
    while d.year==y:
        own='K'
        if d.weekday() in (4,5):
            fri=d-td(d.weekday()-4)
            if jason_weekend_friday(fri,phase): own='J'
        nights[d]=own; d+=td(1)
    if ext_301:  # weekend extended through contiguous Monday no-school day (federal Monday holidays only)
        for m in mon_holidays(y):
            sun=m-td(1); fri=m-td(3)
            if jason_weekend_friday(fri,phase): nights[sun]='J'
    # holidays, lowest priority first
    tg=thanksgiving(y); start=tg-td(2 if tg_dismiss_tue else 1)
    who='J' if y%2==0 else 'K'
    d=start
    while d<=tg+td(2): nights[d]=who; d+=td(1)
    for x in (D(y,7,3),D(y,7,4)): nights[x]='K'          # July 4 (Kelly every year)
    if xmas_overnight:
        nights[D(y,12,24)]='J'; nights[D(y,12,25)]='K'
    else:
        nights[D(y,12,24)]='K'; nights[D(y,12,25)]='K'
    nights[mothers(y)-td(1)]='K'   # Mother's Day Sat 5:30pm-Sun 8:30pm
    nights[fathers(y)-td(1)]='J'   # Father's Day Sat 5:30pm-Sun 8:30pm
    return nights
def count(y,phase,**kw):
    n=owner_map(y,phase,**kw); return sum(1 for v in n.values() if v=='J'), len(n)
def base(y,phase):
    d=D(y,1,1);c=0
    while d.year==y:
        if d.weekday() in (4,5) and jason_weekend_friday(d-td(d.weekday()-4),phase): c+=1
        d+=td(1)
    return c
scen={'LOW (no Xmas Eve overnight; Wed dismissal; no 301(2) ext)':dict(xmas_overnight=False),
      'DRAFT (Xmas Eve overnight; Wed dismissal; no ext)':dict(),
      'DRAFT + Tue dismissal':dict(tg_dismiss_tue=True),
      'HIGH (Xmas Eve overnight; Tue dismissal; 301(2) Monday-holiday ext)':dict(tg_dismiss_tue=True,ext_301=True)}
years=range(2027,2037)
print("Base EOW-only overnights (Fri+Sat of Jason's weekends):")
for y in years: print(y,[base(y,p) for p in (0,1)])
allv={}
for name,kw in scen.items():
    vals=[]
    print("\n==",name)
    for y in years:
        r=[count(y,p,**kw) for p in (0,1)]
        vals+= [c for c,_ in r]
        print(y,"phase0=%d phase1=%d (nights in year %d)"%(r[0][0],r[1][0],r[0][1]))
    allv[name]=vals
    print("min=%d max=%d mean=%.1f"%(min(vals),max(vals),sum(vals)/len(vals)))
print()
for name,v in allv.items():
    mx=max(v); print(f"{name}: range {min(v)}-{mx}; max%={mx/365*100:.1f}%; margin to 109.5(30%)={109.5-mx:.1f}; margin to 110={110-mx}; to 111={111-mx}")
