import re, json
SIG = "\n\nCeleste, PatchWork\nhttps://patchwork.grok.me"
SUBJ_STL = "Quick idea for new inquiries"

def fact(g, f, form, inq):
    return (f"Hello {g}! 👋 I noticed {f}. PatchWork can add a simple {form} with an instant reply, "
            f"so every new {inq} gets a quick answer and nothing slips through, even on busy days. Happy to share how it works!")
def gen(g, topic, form="request form"):
    return (f"Hello {g}! 👋 When someone reaches out about {topic}, a quick first reply can make all the difference. "
            f"PatchWork can set up an instant reply and a simple {form}, so every new inquiry gets answered right away "
            f"and nothing slips through while you're busy. Happy to share how it works!")

# (name, email, group, source, body, note)
S = []
def add(name, email, group, src, body, note=""):
    S.append(dict(name=name, email=email, group=group, src=src, body=body, note=note, subj=SUBJ_STL, kind="stl"))

h19="speed-to-lead-handoff-2026-10-19.md"; h20="speed-to-lead-handoff-2026-10-20.md"
add("Luxury Decks And Fence LLC","ut@diamondsdecksandfence.com","fence/deck",h19,
    fact("Luxury Decks And Fence team","your contact page lists phone and email only, with no quote request form","quote request form","quote request"))
add("I KNOW A GUY HVAC","admin@iknowaguyhvac.com","HVAC",h19, gen("I Know A Guy HVAC team","a repair or new system","service request form"))
add("Superior Rain Gutters","Office@SuperiorRainGutter.com","gutters/roofing",h19, gen("Superior Rain Gutters team","new gutters","quote request form"))
add("North Star Heating & Air Conditioning","customers@northstarheatingandairutah.com","HVAC",h19, gen("North Star Heating & Air team","heating or cooling work","service request form"))
add("Heptech","service@heptechutah.com","computer repair",h19, gen("Heptech team","a computer repair","repair request form"))
add("KT Hardwoods, Inc.","frontdesk@kthardwoods.com","flooring",h20, gen("KT Hardwoods team","a flooring estimate","estimate request form"))
add("Cottonwood Carpet Cleaning","schedule@cottonwoodcarpet.com","carpet cleaning",h20,
    fact("Cottonwood Carpet Cleaning team","your site asks customers to call or email to schedule, with no online form or booking","booking form","booking request"))
add("Salt Lake Monument LLC","slmonument@gmail.com","monuments",h20,
    fact("Salt Lake Monument team","your contact page lists phone, fax and email, with no contact form or online booking","appointment request form","family inquiry"))
add("Hans Monuments","hansmonuments@gmail.com","monuments",h20,
    fact("Hans Monuments team","your contact page asks people to call or email to schedule an appointment, with no contact form","appointment request form","family inquiry"))
add("Cottonwood Landscapes LLC","admin@cottonwoodland.com","landscaping",h20, gen("Cottonwood Landscapes team","a landscaping project","project request form"))
h21="speed-to-lead-handoff-2026-10-21.md"
add("Bryan Automotive Service","bryan644auto@gmail.com","auto repair",h21,
    fact("Bryan Automotive team","your Contact Us page lists just a phone number and email, with no form or online booking","service request form","repair request"))
add("Boulard Heating & Air Conditioning","hvac@boulardheating.com","HVAC",h21,
    fact("Boulard Heating & Air team","free quotes on your site are by phone or email only, with no online request form","quote request form","quote request"))
add("9th & 9th Jewelers","9thand9thjeweler@gmail.com","jewelry",h21,
    fact("9th & 9th Jewelers team","you're open by appointment only, but your site has no online booking or contact form","appointment request form","design inquiry"))
add("Adaline Nails","adalinenailsutah@gmail.com","nail salon",h21,
    fact("Adaline Nails team","your site has no online booking or contact form","booking form","appointment request"))
add("Rp Custom Woodworking LLC","Rpcustoms@roseparkcustoms.com","woodworking/cabinets",h21, gen("Rp Custom Woodworking team","custom stairs or woodwork","project request form"),
    "weakest of the Oct 21 list (Jeffrey); generic pitch, no review cited")
h22="speed-to-lead-handoff-2026-10-22.md"
add("Massage Artistry","MassageArtistryDispatch@gmail.com","massage",h22, gen("Massage Artistry team","booking a massage","booking form"))
add("RO Aesthetics","contact@roaesthetics.com","med spa",h22, gen("RO Aesthetics team","a treatment","booking request form"))
add("Flower Imagination","contact@flowerimagination.com","florist",h22,
    fact("Flower Imagination team","your contact page lists phone and email, with no contact form","order request form","order question"))
add("Elizabeth E. Auger, DPM","contact@slcpodiatrist.com","podiatry",h22,
    fact("Dr. Auger's team","your site offers same-day appointments by phone, but has no online appointment request form","appointment request form","patient request"))
add("Excel Sweeping & Property Maintenance","Excelsweeping@gmail.com","sweeping/snow removal",h22,
    fact("Excel Sweeping team","your contact page lists just a sales phone and email, with no quote request form","quote request form","bid request"))
h23="speed-to-lead-handoff-2026-10-23.md"
add("Miller & Company Property Management","pm@utmillerco.com","property management",h23,
    fact("Miller & Company team","your contact page has no form, just a phone and email","inquiry form","rental inquiry"))
add("The Iron Anvil","sales@ironanvil.net","metal fabrication",h23,
    fact("Iron Anvil team","your contact page mentions you're often out on job sites, and project inquiries come by phone or email only","project request form","project inquiry"))
add("JT Steel","contact@jtsteel.com","metal fabrication",h23,
    fact("JT Steel team","your contact page invites people to tell you what they need and by what date, but there's no form to do it","quote request form","quote request"))
add("I-D Electric Inc","info@idelect.com","electrical",h23,
    fact("I-D Electric team","your site lists a phone and email for scheduling, with no form or online booking","service request form","service request"))
add("Mitchell Acoustics Inc","bids@mitchellacoustics.com","ceiling contractor",h23,
    fact("Mitchell Acoustics team","the Free Quote text on your site isn't linked to a request form","quote request form","quote request"))
c26="speed-to-lead-handoff-2026-10-26.md"
add("Kong Sheds INC.","kongsheds@gmail.com","sheds",c26, gen("Kong Sheds team","a new shed","quote request form"))
add("Fashion Cabinet Mfg., Inc.","sales@fashioncabinet.com","woodworking/cabinets",c26,
    ("Hello Fashion Cabinet team! 👋 When someone sends a kitchen or cabinet inquiry through your site, a quick first reply can make all the difference. "
     "PatchWork can add an instant reply and send every web inquiry to one simple list, so nothing slips through while you're busy. Happy to share how it works!"))
add("Drywall Dynamics","ddynamics1@qwest.net","drywall",c26, gen("Drywall Dynamics team","a drywall job","quote request form"),
    "RISK: only address found is ddynamics1@qwest.net (also on FMCSA/Carrierintel record); may bounce. Old reviews, not cited.")
add("CSS Watches","customerservice@csswatches.com","watch repair/retail",c26,
    fact("CSS Watches team","your site asks shoppers to call so you can check inventory, with no contact form","request form","customer question"))
add("The Weld Shop","info@theweldshop-slc.com","metal fabrication",c26,
    fact("Weld Shop team","free welding estimates on your site are by phone or email only, with no request form","estimate request form","estimate request"))
c27="speed-to-lead-handoff-2026-10-27.md"
add("Partlow Investment Properties","partlowprop@yahoo.com","property management",c27,
    fact("Partlow team","your contact page mentions that property management makes for busy phones","showing request form","rental inquiry"))
add("Maternal Massage & Skin","info@MaternalMassageUtah.com","massage",c27, ("Hello Maternal Massage & Skin team! 👋 When a mom-to-be texts or emails about an appointment, a quick first reply can make all the difference. PatchWork can set up instant replies and a simple daily list of messages still waiting, so nothing slips through while you're busy. Happy to share how it works!"),
    "Weaker: now offers online booking; pitch is about fast replies to messages")
add("Tsosie Law","info@tsosie-law.com","legal",c27, gen("Tsosie Law team","a new legal matter","intake form"))
add("Landscape Management Services (LMS Inc.)","marketing@lms-utah.com","landscaping",c27, gen("LMS team","landscape work","request form"),
    "email from Superpages listing")
add("Trevor Therapy & Associates","info@trevortherapy.com","therapy/mental health",c27,
    ("Hello Trevor Therapy team! 👋 When someone reaches out to start care, a quick first reply can make all the difference. "
     "PatchWork can set up an instant, friendly acknowledgment for calls and emails and a simple daily list of who's still waiting, so nothing slips through while you're busy. Happy to share how it works!"),
    "Weaker: site now has an appointment-request form")
c28="speed-to-lead-handoff-2026-10-28.md"
add("CrossFit Helo","info@crossfithelo.com","gym",c28, gen("CrossFit Helo team","a trial class","trial class sign-up"))
add("Chantel Lauren Bridal","info@chantellauren.com","bridal",c28, gen("Chantel Lauren Bridal team","a bridal appointment","appointment request form"))
add("Famous Appliance Service","dm.famous19@gmail.com","appliance repair",c28, gen("Famous Appliance team","an appliance repair","repair request form"))
add("Raffone Dessiné Legal Services","kmarie@raffonedessine.com","legal",c28, gen("Raffone Dessiné team","a new legal matter","intake form"))
add("Cirrus Properties","cirrus@cirruspro.net","property management",c28, gen("Cirrus Properties team","their HOA or property","contact form"),
    "use cirrus@cirruspro.net per Jeffrey")
c29="speed-to-lead-handoff-2026-10-29.md"
add("Premier Metal Works","office@premiermw.com","metal fabrication",c29,
    fact("Premier Metal Works team","your Get in Touch page is phone and email only, with no contact form","project request form","project inquiry"))
add("Winmark Stamp & Sign","sales@winmarkinc.com","signs/stamps",c29, gen("Winmark Stamp & Sign team","an order","contact form"))
add("Parkin Tennis Courts","info@parkintennis.com","court contractor",c29, gen("Parkin Tennis Courts team","a new court or resurfacing","quote request form"))
add("RedStone Property Maintenance & Landscaping","Info@redstonepml.com","landscaping",c29, gen("RedStone team","landscaping or maintenance","request form"))
add("Electrify Bike Co.","support@electrifybike.com","bike shop",c29, gen("Electrify Bike team","an order or a repair","support request form"))
c30="speed-to-lead-handoff-2026-10-30.md"
add("R.E.N.T.","davidbriggs.rent@gmail.com","property management",c30, gen("R.E.N.T. team","a rental","inquiry form"))
add("Perspective Mental Health PLLC","sdelong@perspectivemh.com","therapy/mental health",c30,
    ("Hello Perspective Mental Health team! 👋 When someone reaches out to start care, a quick first reply can make all the difference. "
     "PatchWork can set up an instant, friendly acknowledgment and a simple intake request form, so every new inquiry gets answered right away and nothing slips through. Happy to share how it works!"))
add("Twigs Flower Co","wecare@twigsflowerco.com","florist",c30, gen("Twigs Flower Co team","an order","contact form"),
    "weak: review 9 years old, not cited")
n2="speed-to-lead-handoff-2026-11-02.md"
add("Davidson Realty INC","info@dripm.com","property management",n2,
    fact("Davidson Realty team","your contact page has no form, just a phone and email","inquiry form","inquiry"))
add("Bodell Appraisers","bodell@bvdappraisers.com","appraisal",n2, gen("Bodell Appraisers team","an appraisal","appraisal request form"))
add("Green Solutions Carpet Cleaning","webmaster@greensolutionscarpetcleaning.com","carpet cleaning",n2,
    fact("Green Solutions Carpet Cleaning team","your site has no contact form or online booking, just phone and email","booking form","booking request"))
add("RLL Insurance","Info@rllinsurance.com","insurance",n2,
    fact("RLL team","your website has no contact form","request form","client question"))
add("V2 Presents","info@v2presents.com","events",n2, gen("V2 Presents team","an event","inquiry form"))
n3="speed-to-lead-handoff-2026-11-03.md"
add("Cannon Law Group","info@cannonlawgroup.com","legal",n3, gen("Cannon Law Group team","a new legal matter","intake form"))
add("The Law Office of Grant D. Gilmore, PLLC","grantdgilmorelaw@gmail.com","legal",n3,
    fact("Grant","your contact page is email-only, with no contact form or booking","intake form","client inquiry"))
add("Wesley Green Roofing / American Roofing","amco@amcoroof.com","gutters/roofing",n3, gen("American Roofing team","a roof repair or replacement","quote request form"),
    "review 10 years old, not cited")
add("ASI Appliance Services","asi@asiapplianceservice.com","appliance repair",n3, gen("ASI Appliance team","an appliance repair","repair request form"),
    "weakest of the Nov 3 list; generic pitch")

W = [
 dict(name="Candelaria Services Handyman", email="candelariaservices.homeandauto@gmail.com", group="handyman", kind="web",
      src="Jeffrey Dean Nov 6 handoff (admin-handoff-2026-11-06.csv; READY in verification-2026-11-06.md)", subj="Quick note about your site", note="",
      body="Hello Candelaria Services team! 👋 Congrats on 4 Nextdoor faves! I noticed your Nextdoor page shows no website, so people searching Google may not find you. PatchWork can build a phone-friendly site for your Salt Lake City handyman and remodel work. Happy to help whenever you're ready!"),
 dict(name="The Handyman (No Slack Construction)", email="bsla3084@hotmail.com", group="handyman", kind="web",
      src="Jeffrey Dean Nov 6 handoff (admin-handoff-2026-11-06.csv; READY in verification-2026-11-06.md)", subj="Quick note about your site", note="",
      body="Hello there! 👋 Congrats on 4 Nextdoor faves for The Handyman! I noticed your Nextdoor page shows no website, so people searching Google may not find you. PatchWork can build a phone-friendly site that shows your Salt Lake City repair and installation work. Happy to help whenever you're ready!"),
]
ALL = S + W
for x in ALL:
    full = x["body"] + SIG
    x["words"] = len(full.split())
    assert x["words"] < 80, (x["name"], x["words"])
    assert "$" not in full
json.dump(ALL, open("/workspace/scout-leads/nov9/leads.json","w"), indent=1, ensure_ascii=False)
print(len(S), len(W), max(x["words"] for x in ALL))
