import sys,re
for fn in sys.argv[1:]:
    t=open(fn).read()
    parts=re.split(r'\n(?=\[\d\d-\d\d \d\d:\d\d )',t)
    print('=====',parts[0].strip().splitlines()[0])
    asst=[i for i,p in enumerate(parts) if ' assistant' in p[:30]]
    keep=set(asst[-4:])
    for i,p in enumerate(parts[1:],1):
        p=re.sub(r'\s+',' ',p)
        if ' user' in p[:30]: print(p[:350])
        elif i in keep: print(p[:1100])
        else: print(p[:160])
