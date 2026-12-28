import re
s=open('src/deck.tpl.html').read()
start=s.index('<!-- 1 COVER -->'); end=s.index('</div></div>\n\n<nav id="bar"')
head,body,tail=s[:start],s[start:end],s[end:]
parts=re.split(r'(?=<!-- \d+ [A-Z])',body); parts=[p for p in parts if p.strip()]
assert len(parts)==12
old={int(re.match(r'<!-- (\d+)',p).group(1)):p for p in parts}
order=[1,2,6,7,3,4,10,5,8,9,11,12]
new=[old[o] for o in order]
def R(t,a,b,cnt=1):
    assert t.count(a)>=1, ('MISSING',a[:70]); return t.replace(a,b)
# renumber pg
for i,p in enumerate(new):
    new[i]=re.sub(r'<span class="pg">\d+</span>',f'<span class="pg">{i+1:02d}</span>',p)
c,m,a1,a2,y1,y2,au,ds,pw,tr,tk,cl=new
# cover
c=R(c,'<div class="name">Kelly Ferguson</div>','<div class="name">Kelly Ferguson <span style="color:var(--dim);letter-spacing:.14em">· Prepared for TogoHealth · South Jordan, UT</span></div>')
c=re.sub(r'(<div class="label" style="margin-block-end:4px">Shipped work in this deck</div>).*?(\n  </div>\n</section>)',lambda mm: mm.group(1)+'''
    <a class="it" data-go="3"><b>Alder</b><span>Clinic workflow app</span></a>
    <a class="it" data-go="5"><b>The Yard</b><span>Field ops desk + PWA</span></a>
    <a class="it" data-go="6"><b>Wholegoods Inventory Desk</b><span>Internal web app</span></a>
    <a class="it" data-go="7"><b>Stripe → n8n → GoHighLevel</b><span>Webhook automation</span></a>
    <a class="it" data-go="7"><b>Alexa-to-Webhook Relay</b><span>Edge worker</span></a>
    <a class="it" data-go="8"><b>DefenseStack</b><span>Public data platform</span></a>
    <a class="it" data-go="9"><b>PatchWork</b><span>Studio + 5 trade demos</span></a>'''+mm.group(2),c,flags=re.S)
# map
m=re.sub(r'<div class="pillars".*?\n  </div>\n</section>','''<div class="pillars" style="margin-block-start:22px">
    <div class="pillar p3" data-go="3">
      <span class="num">01</span><h3>Clinical &amp; Workflow Apps</h3>
      <p>A role-based chart desk that triages incoming faxes, routes orders to the signing clinician, and blocks unsafe prescriptions.</p>
      <div class="chips"><span class="chip">Roles</span><span class="chip">Audit log</span><span class="chip">Demo mode</span></div>
      <div class="jumps"><a class="jump" data-go="3">Alder · Chart &amp; fax desk <span>→ 03</span></a><a class="jump" data-go="4">Alder · Roles &amp; audit <span>→ 04</span></a></div>
    </div>
    <div class="pillar p1" data-go="5">
      <span class="num">02</span><h3>Multi-Location Ops Desks</h3>
      <p>Shared desks that replace inbox hunting and manual spreadsheet reports across a 3-location operation.</p>
      <div class="chips"><span class="chip">PWA</span><span class="chip">Auth</span><span class="chip">Reports</span></div>
      <div class="jumps"><a class="jump" data-go="5">The Yard <span>→ 05</span></a><a class="jump" data-go="6">Rentals + Wholegoods <span>→ 06</span></a></div>
    </div>
    <div class="pillar p2" data-go="8">
      <span class="num">03</span><h3>Public Data Platforms</h3>
      <p>Public-record pricing turned into a searchable, downloadable tool for public defender offices.</p>
      <div class="chips"><span class="chip">Next.js</span><span class="chip">Workers</span><span class="chip">CSV</span></div>
      <div class="jumps"><a class="jump" data-go="8">DefenseStack <span>→ 08</span></a></div>
    </div>
    <div class="pillar p4" data-go="7">
      <span class="num">04</span><h3>Client Web &amp; Backend Automations</h3>
      <p>Signed webhook pipelines, local business sites, and after-hours lead capture.</p>
      <div class="chips"><span class="chip">n8n</span><span class="chip">Workers</span><span class="chip">Vercel</span></div>
      <div class="jumps"><a class="jump" data-go="7">Webhooks &amp; relay <span>→ 07</span></a><a class="jump" data-go="9">PatchWork <span>→ 09</span></a><a class="jump" data-go="10">5 trade demos <span>→ 10</span></a></div>
    </div>
  </div>
</section>''',m,flags=re.S)
# alder 1
a1=R(a1,'Case study · Vertical workflow app · Part 1','Lead case study · Clinical workflow app · Part 1')
a1=R(a1,'<h2>Alder: the chart desk for <em>small medical clinics</em></h2>','<h2>Alder: chart &amp; <em>fax triage desk</em> for clinics</h2>')
a1=R(a1,'Clinic paperwork piles up at the front desk. Alder files it, routes it, and catches conflicts early.','Faxes, orders and charts pile up between the front desk and the clinician. Alder files them, routes them, and catches conflicts early.')
a1=R(a1,'Live first-run screen. The demo starts as clinic admin.','Live workflow prototype with built-in sample data.')
# alder 2
a2=R(a2,'Case study · Vertical workflow app · Part 2','Lead case study · Clinical workflow app · Part 2')
a2=R(a2,'Each login sees the work that belongs to it, and the sensitive steps stay with the clinician.','Built around hand-offs: the desk, medical assistants and clinicians each see their own work, and the signing steps stay with the clinician.')
# yard
y1=R(y1,'Case study · Internal ops desk · Part 1','Case study · Multi-location field ops desk · Part 1')
y1=R(y1,'<h2>The Yard: every machine movement, <em>one searchable desk</em></h2>','<h2>The Yard: field paperwork from 3 sites, <em>one searchable desk</em></h2>')
y1=R(y1,'<li>Search by <b>stock or serial number</b> across every saved slip</li>','<li>Search by <b>stock or serial number</b> across every saved slip</li>\n        <li><b>Phone PWA</b> for staff in the field, with new-slip notifications</li>')
y2=R(y2,'Case study · Internal ops desks · Part 2','Case study · Multi-location ops desks · Part 2')
# close
cl=R(cl,'What I can build for your team','What I can build for TogoHealth')
cl=re.sub(r'<div class="offer"><span class="n">1</span>.*?(\n      <div class="flow")','''<div class="offer"><span class="n">1</span><div><h4>Intake &amp; fax triage desks</h4><p>Auto-file the confident matches, queue the rest for a person, and route work to whoever has to act on it, as in Alder.</p></div></div>
      <div class="offer"><span class="n">2</span><div><h4>Field &amp; multi-state ops tools</h4><p>Phone-friendly desks for mobile MAs and coordinators: search, photos, PDFs, reports, and per-role logins, as in The Yard.</p></div></div>
      <div class="offer"><span class="n">3</span><div><h4>Automated routing &amp; reporting webhooks</h4><p>Signed, fail-closed integrations that move a record from one system to the next without retyping.</p></div></div>
      <div class="offer"><span class="n">4</span><div><h4>Fast internal prototypes &amp; clean web</h4><p>Working demos with built-in sample data, plus clear public pages people can actually use.</p></div></div>\\1''',cl,flags=re.S)
cl=re.sub(r'<div class="dir">.*?\n      </div>','''<div class="dir">
        <a href="https://alderchart.com" target="_blank" rel="noopener"><div><b>Alder</b><small>Clinic chart &amp; fax triage desk · sample-data demo</small></div><em>alderchart.com ↗</em></a>
        <a href="https://theyardnow.com" target="_blank" rel="noopener"><div><b>The Yard</b><small>Multi-location field ops desk · sign-in</small></div><em>theyardnow.com ↗</em></a>
        <a href="https://stripe-n8n-ghl-demo.kelly-f-tatum.workers.dev" target="_blank" rel="noopener"><div><b>Stripe → n8n → GoHighLevel</b><small>Webhook pipeline + dashboard</small></div><em>Live Automation Demo ↗</em></a>
        <a href="https://defensestackhq.com" target="_blank" rel="noopener"><div><b>DefenseStack</b><small>Public legal-tech pricing platform</small></div><em>defensestackhq.com ↗</em></a>
        <a href="https://patchworkhelp.com" target="_blank" rel="noopener"><div><b>PatchWork</b><small>Local web &amp; systems studio</small></div><em>patchworkhelp.com ↗</em></a>
        <div class="d"><div><b>Wholegoods Inventory Desk</b><small>Internal, behind company sign-in</small></div><em>Walkthrough on request</em></div>
        <div class="d"><div><b>Alexa-to-Webhook Relay</b><small>Cloudflare Worker</small></div><em>Code walkthrough on request</em></div>
      </div>''',cl,count=1,flags=re.S)
cl=R(cl,'Kelly Ferguson · Utah</div>','Kelly Ferguson · Utah · Prepared for TogoHealth</div>')
new=[c,m,a1,a2,y1,y2,au,ds,pw,tr,tk,cl]
# relabel slide comments
new=[re.sub(r'<!-- \d+ ',f'<!-- {i+1} ',p,count=1) for i,p in enumerate(new)]
head=head.replace('<title>Kelly Ferguson · Builder Portfolio</title>','<title>Kelly Ferguson · Builder Portfolio · Prepared for TogoHealth</title>')
open('src/deck-togohealth.tpl.html','w').write(head+''.join(new)+tail)
print('ok')
