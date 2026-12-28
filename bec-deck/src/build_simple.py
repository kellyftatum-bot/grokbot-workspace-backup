from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
NAVY=RGBColor(0x1F,0x2A,0x44); CHAR=RGBColor(0x33,0x37,0x3D); GRAY=RGBColor(0x6B,0x70,0x78); RULE=RGBColor(0xC9,0xCE,0xD6)
FONT='Arial'
prs=Presentation(); prs.slide_width=Inches(13.333); prs.slide_height=Inches(7.5); BL=prs.slide_layouts[6]
def tb(s,x,y,w,h,paras,size=26,color=CHAR,bold=False,align=PP_ALIGN.LEFT,anchor=MSO_ANCHOR.TOP,space=18):
    b=s.shapes.add_textbox(Inches(x),Inches(y),Inches(w),Inches(h)); tf=b.text_frame; tf.word_wrap=True; tf.vertical_anchor=anchor
    if isinstance(paras,str): paras=[paras]
    for i,p in enumerate(paras):
        if isinstance(p,str): p={'t':p}
        para=tf.paragraphs[0] if i==0 else tf.add_paragraph(); para.alignment=p.get('align',align); para.space_after=Pt(p.get('space',space))
        r=para.add_run(); r.text=p['t']; f=r.font; f.name=FONT; f.size=Pt(p.get('size',size)); f.bold=p.get('bold',bold); f.color.rgb=p.get('color',color)
    return b
def line(s,x,y,w,h=0.03,c=NAVY):
    r=s.shapes.add_shape(MSO_SHAPE.RECTANGLE,Inches(x),Inches(y),Inches(w),Inches(h)); r.fill.solid(); r.fill.fore_color.rgb=c; r.line.fill.background(); r.shadow.inherit=False
def slide(title):
    s=prs.slides.add_slide(BL)
    tb(s,0.9,0.6,11.5,1.0,title,size=36,bold=True,color=NAVY,anchor=MSO_ANCHOR.BOTTOM)
    line(s,0.95,1.75,1.4)
    tb(s,11.4,6.85,1.2,0.4,str(len(prs.slides)),size=12,color=GRAY,align=PP_ALIGN.RIGHT)
    return s
def bullets(s,items,y=2.4,size=28):
    tb(s,0.9,y,11.5,4.3,[{'t':'•   '+t,'size':size} for t in items],space=26)
def notes(s,t): s.notes_slide.notes_text_frame.text=t

# 1
s=prs.slides.add_slide(BL)
tb(s,0.9,1.8,11.5,1.8,['Wholegoods Inventory Review','2026-12-07'],size=44,bold=True,color=NAVY,space=6)
line(s,0.95,3.85,1.6)
tb(s,0.9,4.15,11.5,0.8,'Keeping our list matched to what\'s really on the lot',size=26,color=CHAR)
tb(s,0.9,5.7,11.5,0.9,['Kelly Ferguson','Sales Administrator, Bonneville Equipment'],size=20,color=GRAY,space=4)
notes(s,"""Thank you for sitting down with me. You said you had concerns about how things have changed, and I want to take that seriously.
I'm going to keep this short. I'll show you what I found, what has actually changed, which is not much, and what I'd like us to agree on.""")

# 2
s=slide('What we all want')
bullets(s,['Know what\'s actually on the lot','Never sell a unit we don\'t have','Kubota\'s records match ours'],y=2.5,size=32)
notes(s,"""I think we want the same things. When a salesman tells a customer we have a unit, it should be there. When we count the yard, the list should match. And when Kubota looks at our inventory, their numbers and ours should agree.
Everything I've done on the inventory list is aimed at those three things.""")

# 3
s=slide('Kubota\'s list vs. ours')
tb(s,0.9,2.2,4.2,2.6,'17',size=150,bold=True,color=NAVY,anchor=MSO_ANCHOR.MIDDLE)
tb(s,5.0,2.55,7.4,2.6,['units Kubota says are at Sandy that weren\'t on our list','Most came in the last week and were never added.'],size=28,anchor=MSO_ANCHOR.MIDDLE)
tb(s,0.9,5.5,11.5,1.0,'St. George had 6 more.',size=26,color=GRAY)
notes(s,"""On 2026-12-07 I pulled Kubota's own inventory list for each store and checked it against ours, one machine at a time.
Kubota says Sandy has 17 units, counting loaders and a few attachments, that were not on our list at all. Most of them were invoiced on 2026-12-02 and 2026-12-04, so they came in and nobody added them yet. Examples are a KX040-5R3AP excavator, two L3902 tractors, and three SCL1000 compact loaders.
St. George had 6 more, including three SVL97 track loaders invoiced in November.
If it's not on our list, a salesman can't find it to sell it.""")

# 4
s=slide('One machine, two stores')
tb(s,0.9,2.4,11.5,3.6,['An SVL65-2HC skid steer shows sold at Springville','and sitting on the lot at St. George.',''],size=32,space=8)
tb(s,0.9,4.6,11.5,1.4,'Same machine: KBCZ021CKSLJ39891. It can\'t be both.',size=26,color=GRAY)
notes(s,"""This is the kind of thing that can bite us. The same SVL65-2HC, serial ending 39891, is marked sold at Springville to Wasatch Equipment Rental and delivered, and at the same time it's listed as on the lot at St. George.
If a St. George salesman quotes that unit, we've sold something we don't have.
There's a second one like it: an SVL75 on the lot at Springville and pending a sale at St. George, serial ending 54665.

If you want more examples:
Three more quick ones from the Kubota check.
Nine items are on our sold list, but Kubota still shows them as available at our stores. Either the sale or transfer didn't get reported to Kubota, or the unit is still here. For example an RTV520 marked delivered to the Salt Lake school district, and an SCL1000 at St. George.
Four KX040 excavators at Sandy are listed as the 5R1A model, and Kubota has them as 5R3A and 5R3AP. That changes what we'd quote.
And an L6060 tractor and a BX23S are on the Sandy list, but Kubota has the L6060 at Springville and the BX23S at St. George.""")

# 6
s=slide('How it got this way')
bullets(s,['Anyone could add or remove lines, any way they liked','Each store kept the list its own way','When I cleaned it up on 2026-12-02, I found 204 problems'],size=28)
tb(s,0.9,5.8,11.5,0.8,'Nobody did this on purpose. There was just no agreed way to do it.',size=24,color=GRAY)
notes(s,"""I want to be fair about this. Nobody caused these problems on purpose.
The old list had no agreed way of doing things. Each store set up its own page differently, and anyone could add, move or remove lines. Over time small mistakes added up: sold units still showing on the lot, the same machine at two stores, the wrong model.
When I cleaned it up on 2026-12-02, I made a backup copy of the old list first, so nothing was lost, and I wrote down 204 problems that needed fixing. TJ asked me to go ahead with the cleanup, and he and I agreed together on how editing would work afterward.""")

# 7
s=slide('What changed, and what didn\'t')
tb(s,0.9,2.3,11.5,1.0,'Nothing about how the yards work changes.',size=30,bold=True,color=NAVY)
bullets(s,['Yards still update dates, status and where a unit sits','Only adding or removing lines goes through a few named people','A dated backup is kept before every change'],y=3.4,size=26)
notes(s,"""This is the part I most want you to hear. Day to day, nothing changes for the yards. They still mark counts, update status when something sells, and change where a unit is sitting.
The only thing that changed is who can add or remove whole lines on the list. Right now that's TJ and me. TJ pointed out that's too narrow as things get busy, and I agree. That's the next slide.
Every change I've made has a dated backup, so we can always go back.""")

# 8
s=slide('The plan going forward')
bullets(s,['1-2 people at each store can add or remove lines','New units go on the list the day they arrive','Every week I check our list against Kubota\'s and follow up with each store'],size=28)
tb(s,0.9,5.9,11.5,0.8,'We can see whose deals the problem units are on, and follow up store by store.',size=24,color=GRAY)
notes(s,"""This is close to what TJ suggested: a few people at each store with more access, so the stores stay in charge of their own yards and someone is clearly responsible.
When an attachment gets mounted on a unit, it gets recorded on that unit instead of being deleted, so we don't lose track of it.
Every week I'll check our list against Kubota's and call each store about anything that doesn't match.
If you ask who's on the problem units, here's what the records show. These are the salesmen on those deals, not necessarily who typed the entry:
- SVL65-2HC ending 39891, sold at Springville and on the lot at St. George: Dave is on the Springville deal.
- SVL75 ending 54665, on the lot at Springville and pending at St. George: Chris is on the St. George deal.
- The unit on the Sandy list as a KX018 that's really an SVL75, ending 48918: the sold list shows it as a dealer transfer under Seaver.
- SVL75 ending 54663, a dealer transfer that's still on the St. George list: Cory.
- Sold but Kubota still shows available: SCL1000 at St. George (Dave), RTV520 (Skip), SSV65 (Kenny), RTVXG850 (Skip; the note says TJ picked it up).
- Attachment K7441-100, sold to JL Concrete per a note naming "dave a.", is still listed on the lot at St. George.
- Attachments listed on the lot but with a salesman and customer on them: Skip 5 and Victor 1 at Sandy, David 2 and Jordan 1 at Springville, Cory 4 and Chris 3 at St. George.
If we need to know exactly who changed a particular line, Google keeps a history of every change, and I can look it up.""")

# 9 ask
s=slide('What I\'m asking')
tb(s,0.9,2.3,11.5,1.4,'Let\'s keep this setup, and pick 1-2 people per store.',size=32,bold=True,color=NAVY)
for i,st in enumerate(['Sandy','Springville','St. George']):
    y=3.9+i*0.95
    tb(s,0.9,y,3.0,0.6,st,size=26)
    line(s,3.9,y+0.52,6.0,0.02,RULE)
notes(s,"""So here's my ask. Let's keep this setup, and let's pick one or two people at each store who can add and remove lines.
If you and TJ give me names for Sandy, Springville and St. George, I'll set them up and walk each of them through it.
Then let's check in after the next two Friday counts, 2026-12-11 and 2026-12-18, and see how it's working. I'm open to adjusting anything that isn't.""")
prs.save('/workspace/bec-deck/Wholegoods_Inventory_Review_Simple_2026-12-07.pptx'); print(len(prs.slides))
