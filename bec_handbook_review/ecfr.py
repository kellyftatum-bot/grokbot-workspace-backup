import sys,re,html,subprocess
def ecfr(title,part,section,date='2026-12-09'):
    u=f'https://www.ecfr.gov/api/versioner/v1/full/{date}/title-{title}.xml?part={part}&section={section}'
    t=subprocess.run(['curl','-sL','--compressed','-A','Mozilla/5.0','-w','\n__HTTP__%{http_code}',u],capture_output=True,text=True).stdout
    b=re.sub(r'<[^>]+>',' ',t); b=html.unescape(b); b=re.sub(r'\s+',' ',b)
    return u,b
def meta(title,part):
    u=f'https://www.ecfr.gov/api/versioner/v1/versions/title-{title}.json?part={part}'
    return subprocess.run(['curl','-sL','-A','Mozilla/5.0',u],capture_output=True,text=True).stdout
if __name__=='__main__':
    u,b=ecfr(*sys.argv[1:4]); print(u); print(b[:int(sys.argv[4]) if len(sys.argv)>4 else 2500])
