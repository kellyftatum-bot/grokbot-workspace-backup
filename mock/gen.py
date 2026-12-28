import subprocess,os
FD="/usr/share/fonts/truetype/sand-box/google/"
T=[
 dict(slug="plumbers",name="Clearline Plumbing Co.",tag="Plumbing",font="Outfit",bg="#f4f8fb",ink="#0f2a3d",acc="#0e7bd6",acc2="#ffb020",hero="linear-gradient(135deg,#0b3b5c,#0e7bd6)",
  head="Leaks, clogs, water heaters. Fixed right the first time.",sub="Licensed plumbers for homes and small businesses. Same-week service.",
  svcs=[("Drain cleaning","Clear slow and blocked drains."),("Water heaters","Repair and replacement."),("Leak repair","Find and fix hidden leaks."),("Fixtures","Faucets, toilets and sinks.")],
  icon="drop",trust=["Licensed & insured","Upfront estimates","Clean, on-time crews"],cta="Book a visit",phone="(555) 014-2290",hours="Mon–Sat 7am–6pm · Emergency calls answered 24/7"),
 dict(slug="electricians",name="Brightwire Electric",tag="Electrical",font="Bricolage Grotesque",bg="#121212",ink="#f5f5f0",acc="#ffd23f",acc2="#ff7a1a",hero="linear-gradient(135deg,#1b1b1b,#2b2b2b)",dark=True,
  head="Safe, clean electrical work for every room.",sub="Panel upgrades, lighting and EV chargers by certified electricians.",
  svcs=[("Panel upgrades","More power, safely."),("Lighting","Indoor and outdoor installs."),("EV chargers","Home charger setup."),("Troubleshooting","Breakers, outlets, wiring.")],
  icon="bolt",on="#121212",trust=["Certified electricians","Code-compliant work","Clear written estimates"],cta="Request service",phone="(555) 027-4418",hours="Mon–Fri 8am–5pm · Sat by appointment"),
 dict(slug="landscapers",name="Fernhollow Landscapes",tag="Landscaping",font="Outfit",bg="#f6f3ea",ink="#22301f",acc="#3f7d3a",acc2="#c58b3a",hero="linear-gradient(135deg,#2f5d2b,#6d9a4a)",
  head="Yards you'll actually want to spend time in.",sub="Design, planting and seasonal care for homes and storefronts.",
  svcs=[("Lawn care","Mowing, edging, feeding."),("Garden design","Beds, borders, shrubs."),("Hardscapes","Patios, paths and walls."),("Seasonal cleanup","Spring and fall tidy-ups.")],
  icon="leaf",trust=["Seasonal care plans","Native-friendly plantings","Tidy job sites"],cta="Get a free estimate",phone="(555) 031-7756",hours="Mon–Sat 7am–5pm · Closed Sundays"),
 dict(slug="auto-repair",name="Ironbridge Auto Service",tag="Auto repair",font="Inter Tight",bg="#eef0f2",ink="#1c1f24",acc="#d7261e",acc2="#ffffff",hero="linear-gradient(135deg,#1c1f24,#3a3f47)",
  head="Honest repairs. Straight answers. Back on the road.",sub="Diagnostics, brakes and maintenance for most makes and models.",
  svcs=[("Diagnostics","Check-engine lights solved."),("Brakes","Pads, rotors and fluid."),("Oil & maintenance","Keep it running smooth."),("Tires & alignment","Rotation and balancing.")],
  icon="wrench",trust=["Most makes & models","Approval before any work","Free courtesy check"],cta="Book an appointment",phone="(555) 048-3302",hours="Mon–Fri 7:30am–6pm · Sat 8am–2pm"),
 dict(slug="shops",name="Willow & Thread Goods",tag="Shop",font="Bricolage Grotesque",bg="#fbf4ef",ink="#3a2a2a",acc="#c4574a",acc2="#e9b949",hero="linear-gradient(135deg,#f3d9cc,#f8e9d8)",light_hero=True,
  head="Handpicked gifts and home goods, ready when you are.",sub="Browse new arrivals, order ahead, and pick up in store.",
  svcs=[("New arrivals","Fresh finds every week."),("Gift wrapping","Ready to give."),("Order ahead","Reserve and pick up."),("Gift cards","Perfect for anyone.")],
  icon="bag",trust=["Small-batch makers","Easy in-store pickup","Gift-ready wrapping"],cta="Shop new arrivals",phone="(555) 052-9184",hours="Tue–Sat 10am–6pm · Sun 11am–4pm"),
]
ICON={
"drop":'<path d="M12 2C9 7 5 10.5 5 14.5A7 7 0 0 0 19 14.5C19 10.5 15 7 12 2Z"/>',
"bolt":'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
"leaf":'<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zm0 0l8-8"/>',
"wrench":'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
"bag":'<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>'}
SV=['<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>','<path d="M4 12h16M12 4v16"/>','<rect x="4" y="4" width="16" height="16" rx="4"/>','<path d="M4 18l6-6 4 4 6-8"/>']
def svg(p,c,s=24,fill=False):
    return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="{c if fill else "none"}" stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{p}</svg>'
def art(t):  # hero illustration (vector shapes only)
    a,b=t['acc'],t['acc2']
    return f'''<svg viewBox="0 0 300 220" class="art"><circle cx="210" cy="90" r="80" fill="{b}" opacity=".25"/><rect x="60" y="60" width="150" height="130" rx="22" fill="#fff" opacity=".14"/>
<g transform="translate(95,70) scale(4.4)">{svg(ICON[t["icon"]],"#fff" if not t.get("light_hero") else a,24)[0:0]}<g fill="none" stroke="{'#fff' if not t.get('light_hero') else a}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">{ICON[t["icon"]]}</g></g>
<circle cx="70" cy="180" r="18" fill="{b}"/><circle cx="250" cy="185" r="10" fill="#fff" opacity=".5"/></svg>'''
def site(t,mobile):
    hc='#fff' if not t.get('light_hero') else t['ink']
    cards=''.join(f'<div class="card"><div class="ic">{svg(SV[i] if i else ICON[t["icon"]],t["acc"],22)}</div><h4>{n}</h4><p>{d}</p></div>' for i,(n,d) in enumerate(t['svcs']))
    return f'''<div class="site {'m' if mobile else 'd'}" style="--bg:{t['bg']};--ink:{t['ink']};--acc:{t['acc']};--acc2:{t['acc2']};--on:{t.get('on','#fff')};font-family:'{t['font']}'">
<div class="nav"><div class="brand">{svg(ICON[t['icon']],t['acc'],22)}<span>{t['name']}</span></div>{'' if mobile else '<div class="links"><span>Services</span><span>About</span><span>Reviews</span><span>Contact</span></div>'}<div class="call">{'☰' if mobile else 'Call '+t['phone']}</div></div>
<div class="hero" style="background:{t['hero']};color:{hc}"><div class="ht"><div class="kick">{t['tag']}</div><h1>{t['head']}</h1><p>{t['sub']}</p>
<div class="btns"><span class="b1">{t['cta']}</span><span class="b2" style="border-color:{hc}">Call {t['phone']}</span></div></div>{art(t)}</div>
<div class="svc"><h3>What we do</h3><div class="cards">{cards}</div></div>
<div class="trust">{''.join(f'<div><b>★</b> {x}</div>' for x in t['trust'])}</div>
<div class="strip"><span>🕒 {t['hours']}</span><span>☎ {t['phone']}</span></div><div class="foot"><span>© {t['name']}</span><span>Services · About · Contact</span></div></div>'''
CSS=f'''
@font-face{{font-family:'Bricolage Grotesque';src:url('file://{FD}Bricolage Grotesque/BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf')}}
@font-face{{font-family:'Outfit';src:url('file://{FD}Outfit/Outfit-VariableFont_wght.ttf')}}
@font-face{{font-family:'Inter Tight';src:url('file://{FD}Inter Tight/InterTight-VariableFont_wght.ttf')}}
*{{box-sizing:border-box;margin:0}} body{{width:1600px;height:1000px;overflow:hidden;font-family:Outfit;background:radial-gradient(circle at 85% 10%,#7d3bf0 0,#3a1574 45%,#1a0f33 100%);position:relative}}
.glow{{position:absolute;left:-150px;bottom:-200px;width:600px;height:600px;border-radius:50%;background:#8ee04a;opacity:.18;filter:blur(90px)}}
.badge{{position:absolute;top:34px;left:40px;background:#8ee04a;color:#1a1224;font:700 26px Outfit;padding:12px 26px;border-radius:40px;letter-spacing:.3px;box-shadow:0 6px 20px rgba(0,0,0,.3)}}
.cap{{position:absolute;top:40px;right:44px;color:#efe6fb;font:600 22px Outfit;opacity:.9}}
.desk{{position:absolute;left:60px;top:120px;width:1060px;height:810px;background:#e9e6ee;border-radius:18px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.45)}}
.bar{{height:40px;background:#dcd8e3;display:flex;align-items:center;gap:8px;padding:0 16px}} .bar i{{width:12px;height:12px;border-radius:50%;background:#bdb6c8;display:block}}
.url{{margin-left:20px;background:#fff;border-radius:8px;height:24px;width:380px;color:#777;font:14px Outfit;display:flex;align-items:center;padding-left:12px}}
.dwrap{{width:1325px;transform:scale(.8);transform-origin:0 0}}
.phone{{position:absolute;left:1180px;top:110px;width:370px;height:820px;border-radius:52px;background:#111;padding:14px;box-shadow:0 30px 70px rgba(0,0,0,.5)}}
.scr{{width:342px;height:792px;border-radius:40px;overflow:hidden;background:#fff;position:relative}}
.notch{{position:absolute;top:10px;left:50%;transform:translateX(-50%);width:110px;height:28px;border-radius:20px;background:#111;z-index:3}}
.pwrap{{width:390px;transform:scale(.877);transform-origin:0 0;padding-top:46px;background:var(--bg)}}
.site{{background:var(--bg);color:var(--ink)}}
.nav{{display:flex;align-items:center;justify-content:space-between;padding:18px 40px}} .brand{{display:flex;gap:10px;align-items:center;font-weight:800;font-size:24px}}
.links{{display:flex;gap:28px;font-size:17px;opacity:.8}} .call{{background:var(--acc);color:#fff;padding:10px 18px;border-radius:10px;font-weight:700;font-size:16px}}
.hero{{display:flex;align-items:center;padding:56px 40px;gap:20px;margin:0 24px;border-radius:24px}} .ht{{flex:1.3}} .art{{flex:1;max-width:360px}}
.kick{{display:inline-block;background:rgba(255,255,255,.18);padding:6px 14px;border-radius:30px;font-size:15px;font-weight:700;margin-bottom:16px}}
h1{{font-size:50px;line-height:1.06;font-weight:800;letter-spacing:-.5px}} .hero p{{font-size:20px;margin:16px 0 26px;opacity:.9}}
.btns{{display:flex;gap:12px;flex-wrap:wrap}} .b1{{background:var(--acc2);color:#111;padding:14px 24px;border-radius:12px;font-weight:800;font-size:18px}} .b2{{border:2px solid;padding:12px 22px;border-radius:12px;font-weight:700;font-size:18px}}
.svc{{padding:34px 40px 24px}} h3{{font-size:28px;margin-bottom:16px}} .cards{{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}}
.card{{background:rgba(127,127,127,.08);border:1px solid rgba(127,127,127,.2);border-radius:16px;padding:20px}} .ic{{width:44px;height:44px;border-radius:12px;background:rgba(127,127,127,.12);display:flex;align-items:center;justify-content:center;margin-bottom:12px}}
h4{{font-size:19px;margin-bottom:6px}} .card p{{font-size:15px;opacity:.75}}
.strip{{margin:10px 24px 30px;background:var(--acc);color:#fff;border-radius:16px;padding:18px 26px;display:flex;justify-content:space-between;font-weight:700;font-size:17px}}
.m .nav{{padding:14px 18px}} .m .brand{{font-size:18px}} .m .call{{padding:8px 12px}} .m .hero{{flex-direction:column;margin:0 12px;padding:28px 20px;align-items:flex-start}} .m .art{{display:none}}
.m h1{{font-size:34px}} .m .hero p{{font-size:17px}} .m .b1,.m .b2{{font-size:16px;width:100%;text-align:center}} .m .svc{{padding:24px 16px}} .m .cards{{grid-template-columns:1fr 1fr;gap:10px}} .m .card{{padding:14px}} .m h4{{font-size:16px}} .m .card p{{font-size:13px}}
.m .strip{{flex-direction:column;gap:8px;margin:6px 12px 20px;font-size:15px}}
.trust{{display:flex;gap:16px;padding:0 40px 18px;font-weight:600;font-size:16px}} .trust div{{flex:1;padding:14px 18px;border-radius:14px;background:rgba(127,127,127,.08)}} .trust b{{color:var(--acc)}}
.foot{{display:flex;justify-content:space-between;padding:18px 40px 60px;opacity:.6;font-size:14px}} .m .trust{{flex-direction:column;padding:0 16px 12px;gap:8px;font-size:14px}} .m .foot{{flex-direction:column;gap:6px;padding:10px 18px 40px}}
.call,.strip{{color:var(--on)!important}}
.dark .card{{background:rgba(255,255,255,.05)}}
'''
for t in T:
    dk=' dark' if t.get('dark') else ''
    dom=t['slug'].replace('-','')
    h=f'''<html><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="glow"></div><div class="badge">Example design</div><div class="cap">PatchWork · {t['tag']} homepage concept</div>
<div class="desk"><div class="bar"><i></i><i></i><i></i><div class="url">{t['name'].split()[0].lower()}{dom}.example</div></div><div class="dwrap{dk}">{site(t,False)}</div></div>
<div class="phone"><div class="scr"><div class="notch"></div><div class="pwrap{dk}" style="--bg:{t['bg']}">{site(t,True)}</div></div></div></body></html>'''
    open(f"{t['slug']}.html","w").write(h)
    subprocess.run(["google-chrome","--headless=new","--no-sandbox","--hide-scrollbars","--force-device-scale-factor=1","--window-size=1600,1000",f"--screenshot=/workspace/patchwork/site-rebuild-2026-11-02/public/media/examples/{t['slug']}.png",f"file:///workspace/mock/{t['slug']}.html"],capture_output=True)
    print(t['slug'],t['name'])
