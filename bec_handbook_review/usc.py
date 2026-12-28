import sys,re,html,subprocess
def get(u): return subprocess.run(['curl','-sL','-A','Mozilla/5.0','-w','\n__HTTP__%{http_code}',u],capture_output=True,text=True).stdout
def usc(title,chap,sec,years=('2024','2023')):
    for y in years:
        u=f'https://www.govinfo.gov/content/pkg/USCODE-{y}-title{title}/html/USCODE-{y}-title{title}-{chap}-sec{sec}.htm'
        t=get(u)
        if '__HTTP__200' in t and 'Page Not Found' not in t[:3000]:
            b=re.sub(r'<[^>]+>',' ',t); b=html.unescape(b); b=re.sub(r'\s+',' ',b)
            return u,b
    return None,''
if __name__=='__main__':
    t,c,s=sys.argv[1:4]
    u,b=usc(t,c,s)
    print(u); print(b[:int(sys.argv[4]) if len(sys.argv)>4 else 3000])
