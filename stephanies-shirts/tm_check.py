import json,urllib.request
U="https://tmsearch.uspto.gov/prod-stage-v1-0-0/tmsearch"
H={"Content-Type":"application/json","User-Agent":"Mozilla/5.0","Origin":"https://tmsearch.uspto.gov","Referer":"https://tmsearch.uspto.gov/search/search-results"}
Q={"festive-ish":["festive ish","festiveish","festive-ish"],
"social battery":["social battery"],
"friendsmas":["friendsmas","friendsmas planning committee","pick a date eventually","planning committee"],
"ornaments":["too many ornaments","no such thing as too many"],
"dog christmas list":["dog's christmas list","dogs christmas list","good spot on the couch","your sandwich"],
"breast or thigh":["breast or thigh","i don't discriminate","i dont discriminate"],
"sourdough":["great with my hands","ask my sourdough","just ask my sourdough"],
"wiener walker":["wiener walker","professional wiener walker","weiner walker"],
"yule log":["ask me about my yule log","my yule log","yule log"]}
out={}
for k,phs in Q.items():
  out[k]=[]
  for p in phs:
    body={"query":{"bool":{"must":[{"match_phrase":{"WM":{"query":p}}}]}},"size":50,"from":0,"track_total_hits":True,"_source":["alive","wordmark","registrationId","internationalClass","goodsAndServices","ownerName"]}
    r=json.load(urllib.request.urlopen(urllib.request.Request(U,json.dumps(body).encode(),H),timeout=30))
    hits=r["hits"]["hits"]; tot=r["hits"]["totalValue"]
    live=[h for h in hits if h["source"].get("alive")]
    out[k].append((p,tot,len(live)))
    print(f"== {k} | '{p}': total {tot}, live {len(live)}")
    for h in live:
      s=h["source"]; cl=",".join(s.get("internationalClass") or [])
      g=" | ".join(x for x in (s.get("goodsAndServices") or []) if "025" in x)[:160]
      print(f"   LIVE {s['wordmark']!r} serial {h['id']} reg {s.get('registrationId')} [{cl}] {'C25: '+g if g else ''}")
