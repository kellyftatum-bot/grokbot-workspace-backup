import re,html,sys
for s in sys.argv[1:]:
    print('===',s)
    b=open(f'pages/{s}.html',errors='ignore').read()
    for k in ['websiteUrl','email','phoneNumber','address','city','description']:
        mm=re.findall(r'"'+k+r'":("(?:[^"\\]|\\.)*"|null)',b)[:1]
        for x in mm: print('  ',k,html.unescape(x.encode().decode('unicode_escape','ignore'))[:700])
    print('   mailto',sorted(set(re.findall(r'mailto:([^"?]+)',b))))
    og=re.search(r'property="og:title" content="([^"]*)',b); print('   og',og.group(1) if og else '')
    print('   owner', re.findall(r'"owner":\{"__ref":"([^"]*)"',b)[:1], 'claim' if 'Claim page' in b else 'noclaim')
