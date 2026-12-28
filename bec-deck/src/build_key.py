from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
NAVY=RGBColor(0x1F,0x2A,0x44); CHAR=RGBColor(0x33,0x37,0x3D); GRAY=RGBColor(0x6B,0x70,0x78); TINT=RGBColor(0xE8,0xEC,0xF3)
FONT='Arial'
prs=Presentation(); prs.slide_width=Inches(13.333); prs.slide_height=Inches(7.5); BL=prs.slide_layouts[6]
def tb(s,x,y,w,h,paras,size=26,color=CHAR,bold=False,anchor=MSO_ANCHOR.TOP,space=16,align=PP_ALIGN.LEFT):
    b=s.shapes.add_textbox(Inches(x),Inches(y),Inches(w),Inches(h)); tf=b.text_frame; tf.word_wrap=True; tf.vertical_anchor=anchor
    if isinstance(paras,str): paras=[paras]
    for i,p in enumerate(paras):
        if isinstance(p,str): p={'t':p}
        para=tf.paragraphs[0] if i==0 else tf.add_paragraph(); para.space_after=Pt(p.get('space',space)); para.alignment=align
        r=para.add_run(); r.text=p['t']; f=r.font; f.name=FONT; f.size=Pt(p.get('size',size)); f.bold=p.get('bold',bold); f.color.rgb=p.get('color',color)
    return b
def rect(s,x,y,w,h,c):
    r=s.shapes.add_shape(MSO_SHAPE.RECTANGLE,Inches(x),Inches(y),Inches(w),Inches(h)); r.fill.solid(); r.fill.fore_color.rgb=c; r.line.fill.background(); r.shadow.inherit=False
KEYS=[]
def slide(title,bullets,key,notes,bsize=26):
    s=prs.slides.add_slide(BL)
    tb(s,0.9,0.45,11.5,1.0,title,size=36,bold=True,color=NAVY,anchor=MSO_ANCHOR.BOTTOM)
    rect(s,0.95,1.55,1.4,0.03,NAVY)
    tb(s,0.9,1.95,11.5,3.0,['•   '+b for b in bullets],size=bsize,space=18)
    rect(s,0.9,5.05,11.55,1.55,TINT); rect(s,0.9,5.05,0.12,1.55,NAVY)
    tb(s,1.25,5.15,11.0,0.4,'KEY POINT',size=14,bold=True,color=NAVY)
    tb(s,1.25,5.5,11.0,1.05,key,size=24,bold=True,color=NAVY,anchor=MSO_ANCHOR.MIDDLE)
    tb(s,11.4,6.9,1.2,0.4,str(len(prs.slides)),size=12,color=GRAY,align=PP_ALIGN.RIGHT)
    s.notes_slide.notes_text_frame.text='\n'.join('- '+n for n in notes)
    KEYS.append(key)
    return s

# 1 title
s=prs.slides.add_slide(BL)
tb(s,0.9,1.8,11.5,1.8,['Wholegoods Sheet','Key Points 2026-12-08'],size=44,bold=True,color=NAVY,space=6)
rect(s,0.95,3.85,1.6,0.03,NAVY)
tb(s,0.9,4.15,11.5,0.8,'What I set up, what we found, and what I\'d like us to agree on',size=24)
tb(s,0.9,5.7,11.5,0.9,['Kelly Ferguson','Sales Administrator, Bonneville Equipment'],size=20,color=GRAY,space=4)
s.notes_slide.notes_text_frame.text='\n'.join('- '+n for n in [
 'Thank Scott and TJ for meeting.',
 'Scott raised concerns about how the process changed. I want to answer that directly.',
 'Plan: why I changed it, real examples, what\'s better now, and what I\'d like us to agree on.'])

slide('Why I changed it',
 ['There was no shared process for the sheet','Each store kept its list its own way','When I cleaned it up on 2026-12-02, I found 204 problems'],
 'There was no shared process, so each store did it differently. That\'s how mistakes piled up.',
 ['Not about blame. Nobody did this on purpose.',
  'Each store had its own layout, store names typed many ways, counts tracked in extra checkbox columns.',
  '204 = the problems I logged when I moved everything into the new layout on 2026-12-02. That is the number I can back up line by line.',
  'If asked about 221: that was my first review count in my 2026-12-02 email, before I logged every item. Use 204 going forward.',
  'I saved a backup of the original before changing anything, and before every change since.'])

slide('Kubota\'s list didn\'t match ours',
 ['Kubota showed 17 Sandy units that weren\'t on our list','Units on the wrong store\'s list, and wrong models','Units marked sold that Kubota still shows available'],
 'Kubota\'s own records and ours didn\'t agree. If it isn\'t on our list, we can\'t sell it.',
 ['From my check against Kubota\'s inventory lists on 2026-12-07.',
  'Sandy 17 missing (most invoiced 2026-12-02 and 2026-12-04, never added); St. George 6 more.',
  'Wrong store: an L6060 on the Sandy list that Kubota has at Springville; a BX23S on Sandy that Kubota has at St. George.',
  'Wrong model: four Sandy KX040s entered as 5R1A, Kubota has 5R3A / 5R3AP.',
  'Same machine at two stores: SVL65-2HC sold at Springville and on the lot at St. George.',
  '9 items on our Sold Sheet that Kubota still shows available.'])

slide('Example: sold in March, still "pending"',
 ['A K7130 coupler for a U27 at St. George (K7130-108)','Our sheet: Pending - Sales Order','RIMSS: sold on 2026-03-30'],
 'An item sold in March still looked like it was waiting to be sold.',
 ['Salesman on the sheet line: Chris. Customer: Tom Appleton.',
  'RIMSS shows it sold 2026-03-30, so the sheet was months behind.',
  'Risk: someone counts it or quotes it as ours.'])

slide('Example: one attachment, three stories',
 ['K7872-5001 at Sandy','The Sold Sheet said sold; Sandy\'s list still showed it available','RIMSS shows a different sale on 2026-12-07'],
 'The same item said three different things in three places.',
 ['Sold Sheet line had Victor as the salesman.',
  'RIMSS: sold 2026-12-07 to Modern Utah Landscape, by Dave Anderson.',
  'Since then someone changed that Sold Sheet line to K7872-5013, and K7872-5013 now shows up twice on the Sold Sheet.',
  'Point: without one way of recording a sale, nobody can tell which record is right.'])

slide('Example: a used U27 typed over',
 ['Used Kubota U27 (serial 44408), $34,000, sale pending','2026-11-30: on the Used Equipment list','2026-12-01: a CASE TR320 was typed over it'],
 'Typing over a line erases a unit, with no record it was ever there.',
 ['Sale pending to David Combe, rep Chris.',
  'Was on Used Equipment row 6 on 2026-11-30; on 2026-12-01 that line became a CASE TR320.',
  'I emailed Chris to ask what happened. (Share his answer if I have it.)',
  'This is the main reason I want the rule "add a new line, don\'t type over one."'])

slide('Sold items now move each evening',
 ['Mark a unit "Sold" and it moves to the Sold Sheet around 5:30 PM','"Sold - Not Delivered" stays where it is','Lines with more than 1 on them wait until someone splits them'],
 'Just mark it "Sold". The sheet now moves it to the Sold Sheet that evening.',
 ['Before: sold items weren\'t moving because the old move setup broke when columns changed.',
  'I set it up so the sheet moves anything marked "Sold" from all six store lists every evening, around 5:30 PM.',
  '"Sold - Not Delivered" stays on the store list until it\'s delivered.',
  'A line with quantity above 1 is held until someone splits it into single lines.'])

slide('What\'s new and better',
 ['An On Order list by store and vendor (Kubota, Land Pride, Werk Brau)','A cleaner list, grouped by model','A checklist for each store, and a check against Kubota\'s list'],
 'Everyone can now see what\'s on order, what\'s on the lot, and what needs fixing.',
 ['On Order: 888 lines, by store, with vendor. Werk Brau always ships to Sandy.',
  'Same layout at all three stores, gray section lines by model so units are easy to find.',
  'Each store has its own checklist of items to confirm or fix.',
  'I compare our list with Kubota\'s so problems get caught early.'])

slide('Going forward: open access, simple rules',
 ['As of 2026-12-08, everyone can add and move lines again','Add a new line, don\'t type over one; mark "Sold" so it moves','1-2 named people per store for adding lines'],
 'Open access only works if we agree on a few simple rules, and TJ and I back them together.',
 ['Access is open again as of 2026-12-08. I\'m not reopening the old fight.',
  'Concern: without agreed rules, overwrites like the U27 / TR320 will happen again.',
  'Designated people per store was TJ\'s suggestion, and I agree with it.',
  'Ask: TJ and I stay on the same page and support the changes we agree on.',
  'Do not call the earlier lockdown "temporary". I never agreed to that.'])

slide('Things to bring up',
 ['17 Kubota orders dropped off without being invoiced','35 St. George lines on 13 orders are in Kubota "Credit Review"'],
 'Two Kubota order issues need someone to follow up this week.',
 ['Dropped off without invoice: 12 Sandy SVL75s, a U27-4R2, a Springville SVL97, and 3 SSV75PHFRC.',
  'Ask: were these cancelled on purpose? Who follows up with Kubota?',
  'Credit Review: 35 St. George lines on 13 orders. Ask what is needed to clear them.'])

# Don't forget
s=prs.slides.add_slide(BL)
tb(s,0.9,0.45,11.5,1.0,'Don\'t forget',size=36,bold=True,color=NAVY,anchor=MSO_ANCHOR.BOTTOM)
rect(s,0.95,1.55,1.4,0.03,NAVY)
short=['No shared process, so mistakes piled up (204 found)','Kubota\'s list didn\'t match ours (17 Sandy units missing)','Coupler sold in March still showed "pending"','One attachment, three different stories','Typing over a line erased a used U27','Mark it "Sold" and it moves that evening','New: On Order list, cleaner layout, store checklists','Open access needs simple agreed rules','Follow up: 17 dropped orders, 35 lines in Credit Review']
tb(s,0.9,1.85,11.6,5.0,['□   '+k for k in short],size=21,space=6)
tb(s,11.4,6.9,1.2,0.4,str(len(prs.slides)),size=12,color=GRAY,align=PP_ALIGN.RIGHT)
s.notes_slide.notes_text_frame.text='\n'.join('- '+k for k in KEYS)
prs.save('/workspace/bec-deck/Wholegoods_Sheet_Key_Points_2026-12-08.pptx'); print(len(prs.slides))
