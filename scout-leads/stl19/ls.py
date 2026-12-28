import json,sys
for f in sys.argv[1:]:
    s=open(f).read(); s=s[s.find('{'):s.rfind('}')+1]
    for r in json.loads(s)['results']['web']:
        print(r['url'],"|",r['title'][:60],"|",(r.get('description',''))[:140].replace("\n"," "))
