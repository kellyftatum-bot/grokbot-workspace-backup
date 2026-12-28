import json,re,html,subprocess,glob
from datetime import datetime
from zoneinfo import ZoneInfo
W='/home/box/.local/bin/weasyprint'
CSS="""body{font-family:'DejaVu Sans',sans-serif;font-size:10.5pt;margin:0}@page{size:letter;margin:0.8in}
h1{font-size:15pt}table.h{border-collapse:collapse;width:100%;margin-bottom:12px}table.h td{border:1px solid #999;padding:4px 8px;vertical-align:top}
table.h td.k{background:#eee;font-weight:bold;width:90px}pre{white-space:pre-wrap;font-family:'DejaVu Sans',sans-serif;font-size:10pt;border-top:1px solid #999;padding-top:8px}
.msg{page-break-inside:auto;margin-bottom:24px}.note{font-size:9pt;color:#555}"""
def load(p):
    s=open(glob.glob('/workspace/agent-tools/'+p+'-*.txt')[0]).read();return json.loads(s[s.index('{'):s.rindex('}')+1])['messages']
def clean(b):
    b=re.sub(r'\(\s*https?://\S*sendgrid\.net\S*\s*\)','',b)
    b=re.sub(r'<https?://[^>]*utm_[^>]*>','',b)
    b=re.sub(r'\n{4,}','\n\n\n',b);return b.strip()
def mt(d): return datetime.fromisoformat(d.replace('Z','+00:00')).astimezone(ZoneInfo('America/Denver')).strftime('%a, %b %d, %Y %I:%M %p MT')
def page(title,msgs,out):
    h=f"<html><head><meta charset='utf-8'><style>{CSS}</style></head><body><h1>{html.escape(title)}</h1><p class='note'>Exported from Gmail account kelly.f.tatum@gmail.com. Body text verbatim; tracking links removed.</p>"
    for m in msgs:
        h+="<div class='msg'><table class='h'>"+''.join(f"<tr><td class='k'>{k}</td><td>{html.escape(v)}</td></tr>" for k,v in [('From',m['from']),('To',m['to']),('Date',mt(m['date'])),('Subject',m['subject'])])+"</table><pre>"+html.escape(clean(m.get('body',''))) +"</pre></div>"
    open(out+'.html','w').write(h+"</body></html>");subprocess.run([W,out+'.html',out],check=True)
pick=lambda ms,i:[m for m in ms if m['id']==i]
t=load('79feb7cd')
jobs=[('Evidence 1 — EYEZY purchase confirmation',load('d8b30952'),'01_2026-10-19_purchase_confirmation.pdf'),
('Evidence 2 — EYEZY automated reply (unmonitored address)',load('64dfd570'),'02_2026-10-21_unmonitored_address_autoreply.pdf'),
('Evidence 3 — Auto-renewal turned off confirmation',load('2abb4cdf'),'03_2026-10-21_auto_renewal_off.pdf'),
('Evidence 4 — EYEZY support Ticket 10785616 (full thread, AI-generated replies)',load('6e83b812'),'04_2026-10-22_ticket_10785616_support_thread.pdf'),
('Evidence 5 — Kelly Ferguson escalation to EYEZY support',pick(t,'1a164567b0d1cbf7'),'05_2026-10-22_escalation_email.pdf'),
('Evidence 6 — Kelly Ferguson refund request to EYEZY support',pick(t,'1a1788079a3a5d94'),'06_2026-10-26_refund_request.pdf')]
for a,b,c in jobs: page(a,sorted(b,key=lambda m:m['date']),c)
