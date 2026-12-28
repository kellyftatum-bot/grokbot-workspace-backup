import re,sys
for fn in sys.argv[1:]:
    s=open(fn,errors='ignore').read()
    print('=====',fn,len(s))
    for pat in [r'(?i)comp\. value', r'(?i)comp value(?!s)', r'(?i)comparable product value\*', r'(?i)our price']:
        ms=list(re.finditer(pat,s))
        print('  ##',pat,len(ms))
        for m in ms[:3]:
            print('    ...',re.sub(r'\s+',' ',s[max(0,m.start()-250):m.end()+120]))
