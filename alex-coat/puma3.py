
import re
for s in ['685211','637244','685221']:
    h=open('pages/puma_'+s+'.html').read().replace('\\"','"')
    print('==',s)
    for pat in [r'"sizeLabel"', r'"displaySize"', r'"productSize"', r'"size"', r'orderable"', r'"quantity"']:
        ms=[m.start() for m in re.finditer(pat,h)]
        print(pat,len(ms))
        for i in ms[:2]: print('   ',h[max(0,i-150):i+250].replace('\n',' '))
