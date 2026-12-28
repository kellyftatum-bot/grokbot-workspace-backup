import json,subprocess,urllib.parse,os,sys
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
trades=["plumber","electrician","heating and air conditioning","landscaping","auto repair","lawn care","sprinkler","roofing","tree service","auto body","garage door","handyman","tire","appliance repair","fence","concrete","painting contractor","welding","towing","pest control","locksmith","flooring","carpet cleaning","window cleaning","furniture","jewelry","boutique","hardware store","bike shop","pawn shop","florist","upholstery","small engine repair","transmission","mechanic","septic","drain cleaning","water heater","masonry","remodeling"]
cities=["West Jordan, UT","Salt Lake City, UT"]
out={}
for t in trades:
  for c in cities:
    for p in (1,2,3):
      fn=f"bbb/{t.replace(' ','_')}_{c[:3]}_{p}.json"
      if not os.path.exists(fn):
        u="https://www.bbb.org/api/search?"+urllib.parse.urlencode({"find_text":t,"find_loc":c,"page":p})
        subprocess.run(["curl","-sL","-m","25","-A",UA,"-o",fn,u])
      try: d=json.load(open(fn))
      except Exception as e: print("ERR",fn,file=sys.stderr); continue
      for r in d.get("results",[]):
        if r.get("city","").lower() in ("west jordan","salt lake city") and not r.get("outOfBusinessStatus"):
          out.setdefault(r["id"].split("_")[1],dict(name=r["businessName"],city=r["city"],addr=r.get("address"),phone=(r.get("phone") or [""])[0],tob=r.get("tobText"),rating=r.get("rating"),acc=r.get("bbbMember"),url="https://www.bbb.org"+r["reportUrl"],q=t))
json.dump(out,open("bbb-all.json","w"),indent=1)
print(len(out))
