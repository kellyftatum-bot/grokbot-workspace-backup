import re,textwrap,os,sys
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
os.chdir(sys.argv[1])
files="src/routes/index.tsx src/routes/login.tsx src/components/company-host.tsx src/components/yard-desk.tsx src/lib/door.ts src/lib/companies.functions.ts src/lib/people.functions.ts src/lib/rental.functions.ts src/lib/movements.functions.ts src/lib/slip.ts src/lib/fastfield.server.ts src/routes/api/yard-photo/$file.ts scripts/pull-history.mjs src/styles.css".split()+sorted(f"migrations/{x}" for x in os.listdir('migrations') if x.endswith('.sql') and x[:4] in [f"{i:04d}" for i in range(2,12)])
red={}
def R(path,s):
    n=0
    def sub(p,s,repl='[REDACTED]'):
        nonlocal n
        s,k=re.subn(p,repl,s); n+=k; return s
    s=sub(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}",s)
    if path.endswith('0007_dev_email.sql'): s=sub(r"'[^']{20,}'",s,"'[REDACTED]'")
    s=sub(r"BONNEVILLE EQUIPMENT|Bonneville Equipment|BonnevilleYardDesk|\bBonneville\b",s)
    red[path]=n; return s
lines=[]; total=0
for f in files:
    t=open(f).read(); total+=t.count('\n')
    lines.append(f"// ===== FILE: {f} =====")
    for l in R(f,t).expandtabs(2).split('\n'):
        w=textwrap.wrap(l,110,drop_whitespace=False,replace_whitespace=False) or ['']
        lines+=[w[0]]+['    '+x for x in w[1:]]
pages=[lines[i:i+50] for i in range(0,len(lines),50)]
N=len(pages); sel=list(range(N)) if N<=50 else list(range(25))+list(range(N-25,N))
c=canvas.Canvas('/workspace/the_yard/copyright_deposit_DRAFT.pdf',pagesize=letter)
for j,i in enumerate(sel):
    c.setFont('Helvetica',8); c.drawString(40,770,"DRAFT – for review – not legal advice    The Yard – source code deposit")
    y=750
    if j==0:
        c.setFont('Helvetica-Bold',12); c.drawString(40,y,"The Yard  –  Version as of October 29, 2026  –  Claimant: Kelly Ferguson"); y-=14
        c.setFont('Helvetica',8); c.drawString(40,y,f"Identifying portion: first 25 and last 25 of {N} pages of application source (37 CFR 202.20(c)(2)(vii)). [REDACTED] = personal data, credentials, Bonneville marks."); y-=14
    c.setFont('Courier',7.2)
    for l in pages[i]: c.drawString(36,y,l); y-=13.1
    c.setFont('Helvetica',8); c.drawRightString(575,25,f"Deposit page {j+1} of {len(sel)}  (source page {i+1} of {N})")
    c.showPage()
c.save()
starts={}
for k,p in enumerate(pages):
    for l in p:
        if l.startswith('// ===== FILE'): starts[l[15:-6]]=k+1
print(len(files),total,len(lines),N,sum(red.values()),{k:v for k,v in red.items() if v},starts)
