import sys,json,urllib.request
for d in sys.argv[1:]:
    out=[]
    for t in ('A','NS'):
        try:
            j=json.load(urllib.request.urlopen(f'https://dns.google/resolve?name={d}&type={t}',timeout=15))
            ans=[a['data'] for a in j.get('Answer',[])]
            out.append(f"{t}:st{j['Status']}:{','.join(ans[:3])}")
        except Exception as e: out.append(f'{t}:err')
    print(d,' | '.join(out))
