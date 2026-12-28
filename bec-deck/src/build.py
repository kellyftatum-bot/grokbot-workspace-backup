from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

NAVY=RGBColor(0x1F,0x2A,0x44); ORANGE=RGBColor(0xE0,0x6C,0x00); GRAY=RGBColor(0x55,0x5B,0x66)
DARK=RGBColor(0x26,0x2B,0x33); LIGHT=RGBColor(0xF2,0xF4,0xF7); WHITE=RGBColor(0xFF,0xFF,0xFF)
MID=RGBColor(0xD9,0xDE,0xE6); BAND=RGBColor(0xF6,0xF7,0xF9)
FONT='Arial'
prs=Presentation(); prs.slide_width=Inches(13.333); prs.slide_height=Inches(7.5)
BLANK=prs.slide_layouts[6]
TITLE='Wholegoods Inventory Review 2026-12-07'

def tb(slide,x,y,w,h,paras,size=14,color=DARK,bold=False,align=PP_ALIGN.LEFT,anchor=MSO_ANCHOR.TOP,spacing=4):
    s=slide.shapes.add_textbox(Inches(x),Inches(y),Inches(w),Inches(h)); tf=s.text_frame; tf.word_wrap=True
    tf.margin_left=tf.margin_right=Inches(0.05); tf.margin_top=tf.margin_bottom=Inches(0.03); tf.vertical_anchor=anchor
    if isinstance(paras,str): paras=[paras]
    for i,p in enumerate(paras):
        para=tf.paragraphs[0] if i==0 else tf.add_paragraph()
        if isinstance(p,dict): runs=p.get('runs',[(p.get('text',''),{})]); popt=p
        else: runs=[(p,{})]; popt={}
        para.alignment=popt.get('align',align); para.space_after=Pt(popt.get('space',spacing))
        bullet=popt.get('bullet',False)
        for t,o in runs:
            r=para.add_run(); r.text=(('•  ' if bullet and t is runs[0][0] else '')+t)
            f=r.font; f.name=FONT; f.size=Pt(o.get('size',popt.get('size',size))); f.bold=o.get('bold',popt.get('bold',bold))
            f.color.rgb=o.get('color',popt.get('color',color)); f.italic=o.get('italic',False)
    return s

def rect(slide,x,y,w,h,fill,line=None,shape=MSO_SHAPE.RECTANGLE):
    s=slide.shapes.add_shape(shape,Inches(x),Inches(y),Inches(w),Inches(h))
    s.fill.solid(); s.fill.fore_color.rgb=fill
    if line is None: s.line.fill.background()
    else: s.line.color.rgb=line; s.line.width=Pt(0.75)
    s.shadow.inherit=False
    return s

def base(title,sub=None,n=None):
    s=prs.slides.add_slide(BLANK)
    tb(s,0.6,0.35,12.1,0.7,title,size=28,bold=True,color=NAVY,anchor=MSO_ANCHOR.BOTTOM)
    rect(s,0.65,1.12,1.1,0.06,ORANGE)
    if sub: tb(s,0.6,1.25,12.1,0.45,sub,size=14,color=GRAY)
    rect(s,0.6,7.0,12.13,0.01,MID)
    tb(s,0.6,7.05,8,0.3,TITLE+'  |  Kelly Ferguson',size=9,color=GRAY)
    tb(s,11.7,7.05,1.03,0.3,str(len(prs.slides)),size=9,color=GRAY,align=PP_ALIGN.RIGHT)
    return s

def notes(s,text): s.notes_slide.notes_text_frame.text=text

def table(s,x,y,w,colw,rows,size=11,hsize=11,rowh=0.32):
    nr=len(rows); nc=len(rows[0])
    gt=s.shapes.add_table(nr,nc,Inches(x),Inches(y),Inches(w),Inches(rowh*nr)); t=gt.table
    tblPr=gt._element.graphic.graphicData.tbl.tblPr
    # remove default style banding look
    tblPr.set('bandRow','0'); tblPr.set('firstRow','0')
    for j,cw in enumerate(colw): t.columns[j].width=Inches(cw)
    for i,row in enumerate(rows):
        t.rows[i].height=Inches(rowh)
        for j,val in enumerate(row):
            c=t.cell(i,j); c.margin_left=c.margin_right=Inches(0.07); c.margin_top=c.margin_bottom=Inches(0.03)
            c.vertical_anchor=MSO_ANCHOR.MIDDLE
            c.fill.solid(); c.fill.fore_color.rgb = NAVY if i==0 else (BAND if i%2==0 else WHITE)
            tf=c.text_frame; tf.word_wrap=True
            parts=val if isinstance(val,list) else [val]
            for k,pt in enumerate(parts):
                p=tf.paragraphs[0] if k==0 else tf.add_paragraph()
                bold=False
                if isinstance(pt,tuple): pt,bold=pt
                r=p.add_run(); r.text=pt; f=r.font; f.name=FONT
                f.size=Pt(hsize if i==0 else size); f.bold=(i==0) or bold
                f.color.rgb= WHITE if i==0 else DARK
    return gt

# ---------- 1 Title
s=prs.slides.add_slide(BLANK)
rect(s,0,0,13.333,7.5,NAVY)
rect(s,0.9,3.55,1.4,0.07,ORANGE)
tb(s,0.85,1.9,11.5,1.6,'Wholegoods Inventory Review\n2026-12-07',size=40,bold=True,color=WHITE,anchor=MSO_ANCHOR.BOTTOM)
tb(s,0.85,3.8,11.5,0.6,'Protecting inventory accuracy at Sandy, Springville and St. George',size=20,color=RGBColor(0xDD,0xE3,0xEE))
tb(s,0.85,5.6,11.5,0.8,['Kelly Ferguson, Sales Administrator','Bonneville Equipment'],size=14,color=RGBColor(0xB8,0xC2,0xD3),spacing=2)
notes(s,"""Thank you for making time for this. You said you had concerns about how the process and procedures have changed, and I want to take those seriously.
I've put together what the records show: what the workbook looked like before the cleanup, what I found, an independent check against Kubota's own inventory lists, and what I'm proposing going forward.
My goal is the same as yours: inventory numbers we can trust when we sell, order and report.""")

# ---------- 2 Purpose
s=base('Why we\'re meeting')
tb(s,0.6,1.45,12.1,1.0,["You raised concerns on 2026-12-07 about how we changed the process and procedures. I want to walk through what the records show, what has changed, and a plan that lets the stores keep their yards current without losing accuracy."],size=16)
cards=[('204','issues logged when the workbook was cleaned up on 2026-12-02'),
       ('23','units Kubota shows available at our stores that were missing from our sheet (2026-12-07)'),
       ('487','open items on the location checklists shared 2026-12-07')]
for i,(num,lab) in enumerate(cards):
    x=0.6+i*4.1
    rect(s,x,2.75,3.85,2.3,LIGHT)
    rect(s,x,2.75,0.08,2.3,ORANGE)
    tb(s,x+0.3,2.9,3.4,0.9,num,size=44,bold=True,color=NAVY)
    tb(s,x+0.3,3.85,3.4,1.1,lab,size=14,color=DARK)
tb(s,0.6,5.35,12.1,1.4,[{'runs':[('What I\'m asking for: ',{'bold':True,'color':NAVY}),('your support for a controlled editing process, and names for one or two designated editors at each location. The goal is not to take editing away from the stores. It is to agree on who changes the structure of the sheet, and how.',{})]}],size=15)
notes(s,"""Three numbers frame this.
204: when I cleaned up the workbook on 2026-12-02, I logged 204 issues in the Review log, from sold units still counted on hand to the same serial at two stores.
23: today I compared our sheet with Kubota's Product Locator AVAIL lists for each store. Kubota shows 23 available units that were not on our store tabs at all.
487: the location checklists I sent out today have 487 items for the stores to confirm or fix.
What I'm asking for is your support for a process with designated editors at each location, which is close to what TJ suggested, and the names of those editors.""")

# ---------- 3 Timeline
s=base('How we got here','The key steps and the emails that record them. A dated backup was saved before each change')
ev=[('2026-12-01','I asked each location to count all equipment and attachments every Friday. You replied "Thank you Kelly."'),
    ('2026-12-02  13:36','I emailed you and TJ the cleanup proposal (221 items found in my review). TJ: "Yes, please help me clean it up." He also said each location needs to be able to update its own yard.'),
    ('2026-12-02  15:44','Saved a dated backup of the original workbook, applied the new layout, and emailed the team how to use it (16:41).'),
    ('2026-12-02  17:51','TJ reported he could not edit from his phone in Springville and asked that we test changes before releasing them.'),
    ('2026-12-03','TJ and I agreed to lock the structure: only the two of us can add, move or delete rows, columns and tabs. Everyone else keeps updating values. Backup saved first.'),
    ('2026-12-07','Compared our sheet with Kubota\'s AVAIL lists and sent each location its checklist. TJ: "Yes, we agreed to lock down the sheet while everyone gets used to the new layout," and asked for a sustainable plan. I replied with the proposal on slide 11.')]
y=1.95
rect(s,2.62,2.05,0.03,4.7,MID)
for d,t in ev:
    rect(s,2.55,y+0.1,0.17,0.17,ORANGE,shape=MSO_SHAPE.OVAL)
    tb(s,0.6,y,1.85,0.5,d,size=13,bold=True,color=NAVY,align=PP_ALIGN.RIGHT)
    tb(s,2.95,y,9.8,0.8,t,size=13)
    y+=0.8
notes(s,"""I want to be clear about the sequence, because I didn't make these changes on my own.
On 2026-12-01 I asked for Friday counts at every location. On 2026-12-02 I sent you and TJ the proposal with the review findings, and TJ asked me to go ahead with the cleanup. TJ's concern from the start was that the locations need to be able to update their own yards. I agree with that, and the proposal later in this deck addresses it.
I saved a backup of the original workbook before touching anything, and I have saved a dated backup before every change since then. There are 17 of them in Drive.
TJ flagged phone editing that evening. That is a real concern, and I'd like us to test from a phone together.
On 2026-12-03 TJ and I agreed to lock the structure only. Everyone can still update values.
Today TJ confirmed that agreement in writing and asked for a sustainable plan, and I sent him one.""")

# ---------- 4 Old workbook
s=base('What the old workbook looked like','From the snapshot of the original saved 2026-12-02 15:44, before any cleanup')
L=[{'runs':[('Each store\'s tab was built differently',{'bold':True,'color':NAVY})],'space':2},
   {'text':'Sandy had separate Branch and Location columns. On Springville and St. George, "Location" held the store and an unlabeled column held the spot on the lot.','bullet':True,'size':13},
   {'text':'St. George\'s store column was typed 6 ways: STG (64), St. George (29), St George (6), sTG (2), st. George (1), and "Sandy" and "Yard" (2 each).','bullet':True,'size':13,'space':10},
   {'runs':[('Counts were ad-hoc checkbox columns',{'bold':True,'color':NAVY})],'space':2},
   {'text':'Sandy: "Inventoried 11/16" (no year). Springville: "Date Inventoried 11/10/26". St. George: bare dates 2026-09-29, 2026-07-15, 2026-08-14, 2026-10-26, out of order.','bullet':True,'size':13},
   {'text':'Sandy also had 18 unlabeled checkbox columns (Q to AH).','bullet':True,'size':13}]
R=[{'runs':[('Headers and dropdowns didn\'t hold',{'bold':True,'color':NAVY})],'space':2},
   {'text':'St. George\'s mounted-attachment column was headed "2522422". Springville Loose Attachments had no header row at the top.','bullet':True,'size':13},
   {'text':'Status dropdowns existed only on scattered cells, in 15 different versions (e.g. "Doc sent to Customer" vs "Documents sent to Customer").','bullet':True,'size':13},
   {'text':'On the Sold Sheet, salesperson names sit under the "Customer and Sale Order Number" header.','bullet':True,'size':13,'space':10},
   {'runs':[('Rows and tabs piled up',{'bold':True,'color':NAVY})],'space':2},
   {'text':'St. George Loose Attachments had 1,056 rows; 743 were completely empty. A second copy of that tab sat beside it.','bullet':True,'size':13},
   {'text':'Everyone with access could add, move or delete rows, columns and tabs, with no agreed rules for how.','bullet':True,'size':13}]
[p.update(size=14) for p in L+R if p.get('size')==13]
tb(s,0.6,1.85,5.95,5.0,L,size=14)
tb(s,6.85,1.85,5.9,5.0,R,size=13)
notes(s,"""This slide is about structure, not people. Everything here comes from the backup of the original workbook I saved on 2026-12-02 at 15:44, before I changed anything.
The three stores had three different layouts. On St. George the store name was typed six different ways, and "Sandy" and "Yard" also appear in that column.
Counts were tracked by adding checkbox columns, each labeled differently. St. George's count columns were dated out of order, and Sandy's had no year.
There were some dropdowns, but 15 different versions of the status list, on scattered cells. Nothing stopped someone from typing around them.
St. George Loose Attachments had 743 empty rows out of 1,056.
None of this was anyone's fault. With no agreed rules, everyone did what made sense to them, and over time the sheet stopped agreeing with itself. That's what I mean when I say there was no real procedure in place.""")

# ---------- 5 Cleanup findings
s=base('What the 2026-12-02 cleanup found','204 issues logged in the Review log, by type')
bars=[('Non-date value in a date column',45),('Count column with a typed mark, not a checkbox',25),('Same attachment ID listed more than once',24),
      ('Row with no model / part number or serial',22),('Attachment on Sold Sheet but listed on hand',18),('Status unclear',14),('Transfer note on a unit (which store?)',12),
      ('Same serial at two stores',5),('Unit also on the Sold Sheet',4),('Serials one character apart',4),('Other layout and header issues',31)]
y=1.85; mx=45
for lab,v in bars:
    tb(s,0.6,y,3.55,0.4,lab,size=11,align=PP_ALIGN.RIGHT,anchor=MSO_ANCHOR.MIDDLE)
    w=max(0.05,2.6*v/mx)
    rect(s,4.25,y+0.08,w,0.27,NAVY if lab!='Other layout and header issues' else MID)
    tb(s,4.3+w,y,0.6,0.4,str(v),size=11,bold=True,color=NAVY,anchor=MSO_ANCHOR.MIDDLE)
    y+=0.44
rect(s,7.75,1.85,4.98,4.95,LIGHT)
ex=[{'runs':[('Examples (original row numbers)',{'bold':True,'color':NAVY})],'size':14,'space':8},
    {'runs':[('Sold but still on hand: ',{'bold':True}),('Sandy Loose Attachments r18, K7769-1000, On Hand. Sold Sheet r624 lists it sold. 13 Sandy attachments were like this.',{})],'size':12,'space':8},
    {'runs':[('Same unit at two stores: ',{'bold':True}),('SVL65-2HC KBCZ021CKSLJ39891 was Pending at Springville (r84) and On Hand at St. George (r78).',{})],'size':12,'space':8},
    {'runs':[('Hold note in the wrong column: ',{'bold':True}),('Sandy r22 KX040-5R3A had "DO NOT SELL" typed in the Salesman column.',{})],'size':12,'space':8},
    {'runs':[('Wrong store tab: ',{'bold':True}),('SVL75-3HCC KBCZ053CES1H45246 was on the St. George tab with Branch "Sandy".',{})],'size':12,'space':8},
    {'runs':[('Dates as text: ',{'bold':True}),('43 Springville rows had "FALSE" in the Out Date column.',{})],'size':12}]
tb(s,7.95,1.98,4.6,4.8,ex)
notes(s,"""When I moved the data into the new layout, I logged every problem I found in a Review log, 204 items. Nothing was deleted to hide a problem. The values were kept as entered, and the original tabs are still in the file, hidden as "(old layout)".
The biggest groups are data entry problems the old layout allowed: text in date columns, typed x's instead of checkboxes, duplicate attachment IDs, and rows with no model or serial.
The ones that matter most for selling are sold items still showing on hand and the same unit listed at two stores. For example, the SVL65-2HC ending 39891 was pending to Wasatch Equipment Rental at Springville and on hand at St. George at the same time.
The Review tab in the live sheet still shows 199 of these 204 items as open.""")

# ---------- 6 Kubota 1
s=base('Independent check: Kubota\'s own AVAIL lists (2026-12-07)','KubotaLink Product Locator, one list per store, compared serial by serial with our sheet')
rect(s,0.6,1.9,5.95,4.9,LIGHT); rect(s,6.8,1.9,5.93,4.9,LIGHT)
tb(s,0.8,2.0,5.6,0.9,[{'runs':[('23',{'size':30,'bold':True,'color':ORANGE}),('  Kubota shows available, not on our store tabs',{'size':15,'bold':True,'color':NAVY})]},
   {'text':'Sandy 17, St. George 6','size':13,'color':GRAY}])
table(s,0.8,3.05,5.55,[1.55,2.35,1.65],[
    ['Store / model','Serial','Kubota invoice'],
    ['Sandy KX040-5R3AP','KBCDZ18CLT3G18873','2026-12-02'],
    ['Sandy L3902HST-1','KBULVBHRKTGKF1593','2026-12-02'],
    ['Sandy SCL1000 (3)','KBXLCA1UARLM19017 + 2 more','2026-12-04'],
    ['St. George SVL97-3HFCC (3)','KBCZ065CAT1J25851 + 2 more','2026-11-13 / 11-16'],
],size=11,rowh=0.42)
tb(s,0.8,5.3,5.6,1.4,'Most of Sandy\'s were invoiced 2026-12-02 and 2026-12-04, so they are new arrivals that weren\'t added the day they came in. St. George\'s were invoiced in November.',size=12)
tb(s,7.0,2.0,5.6,0.9,[{'runs':[('9',{'size':30,'bold':True,'color':ORANGE}),('  on our Sold Sheet, Kubota still shows available',{'size':15,'bold':True,'color':NAVY})]},
   {'text':'Sandy 7 (incl. 3 couplers), St. George 2','size':13,'color':GRAY}])
table(s,7.0,3.05,5.55,[1.75,2.1,1.7],[
    ['Store / model','Serial','Our Sold Sheet'],
    ['Sandy KX040-4R1A','KBCDZ15CHR3G55016','r1663 "SHIPPED"'],
    ['Sandy RTV520-H','A5KA1DGACTG032559','r2148 "Delivered"'],
    ['Sandy SSV65PHRC','KBCZ131CJTGB28794','r2004 "sold Not Delivered"'],
    ['St. George RTVXG850','A5KH1RGNERG054737','r1941 "Transfered to sandy"'],
    ['St. George SCL1000','KBXLCA1UJSLJ21973','r2096 "Documents sent"'],
],size=11,rowh=0.42)
tb(s,7.0,5.75,5.6,1.0,'Either the unit is still here and the Sold Sheet is wrong, or the sale or transfer was never reported to Kubota. Either way, it needs a check.',size=12)
notes(s,"""To check the sheet independently, I pulled Kubota's own Product Locator AVAIL lists for each store today and matched them serial by serial.
Left side: 23 units Kubota says are available at our stores that are not on our store tabs at all. Most of Sandy's were invoiced on 2026-12-02 and 2026-12-04, so they arrived and weren't added. That is exactly the "add it the day it arrives" step in my proposal.
Right side: 9 items on our Sold Sheet that Kubota still shows as available. I'm not saying the Sold Sheet is wrong. It may be that the retail or transfer wasn't reported to Kubota. But one of the two records is wrong, and both affect what we think we have.
For balance: 62 units on our tabs aren't on Kubota's lists, mostly at St. George. Many of those may be rentals, used units or transfers that Kubota doesn't list, so I'm treating them as items to confirm, not as errors.""")

# ---------- 7 Kubota 2
s=base('Wrong store, wrong model, serial typos','From the same Kubota comparison. Row numbers are live rows as of 2026-12-07')
table(s,0.6,1.85,12.13,[2.0,4.9,5.23],[
    ['Issue','Our sheet','Kubota'],
    ['Wrong store','L6060HSTC KBUL5FHCJR8B55669 on the Sandy tab r232 (counted at Sandy 2026-12-04)','Listed under Springville'],
    ['Wrong store','BX23SLSB-R-1 KBUC1DHRLTGHD2770 on the Sandy tab r198, Front Lot','Listed under St. George'],
    ['Wrong model','Sandy r33 to r36: four units entered as KX040-5R1A','KX040-5R3A (3) and KX040-5R3AP (1)'],
    ['Wrong model','St. George r149: L7060PRMC KBULSDHCTT8B10604','L6070PRMC'],
    ['Wrong model','St. George r160: M7040HSD12 KBUMFCDCJT8BA6920','M7060HDC12'],
    ['Model vs serial','Sandy r9 labeled KX018-4R1 but carries SVL75 serial KBCZ053CVS1L48918','Kubota\'s KX018-4R1 at Sandy is KBCGF15CTTZF48918'],
    ['Serial typo','Springville r22: KBCDZ18CHR3A15990','KBCDZ18CHT3A15990'],
    ['Same serial, two stores','KBCZ021CKSLJ39891: Sold at Springville r82, On Hand at St. George r71','Not on any store\'s AVAIL list'],
    ['Same serial, two stores','KBCZ053CCT1D54665: On Hand at Springville r93, Pending at St. George r58','Not on any store\'s AVAIL list'],
],size=11,rowh=0.43)
tb(s,0.6,6.3,12.1,0.6,'Also found: 118 DCU6770 couplers on Kubota\'s lists with no serial recorded on our tabs, and 17 models that differ only in abbreviation.',size=12,color=GRAY)
notes(s,"""These are the kinds of errors that cause real problems: quoting the wrong model, or telling a customer a unit is at the wrong store.
The L6060 on the Sandy tab was counted at Sandy on 2026-12-04, but Kubota has it under Springville. In the original workbook it was also listed on the St. George tab as a dealer transfer. So the transfer may not be recorded with Kubota, or the unit is at the wrong store.
The four KX040s on Sandy rows 33 to 36 are entered as 5R1A, and Kubota has them as 5R3A and 5R3AP. That changes what we'd quote.
Sandy row 9 is labeled as a KX018 but the serial belongs to an SVL75, and the Sold Sheet shows that serial as a dealer transfer.
Two serials are listed at two stores, with conflicting statuses.
None of these needs anyone to be blamed. They need one person at each store responsible for fixing them, and a weekly check so they don't build up again.""")

# ---------- 8 Checklists
s=base('Location checklists: 487 items to confirm or fix','"BEC Inventory Checklist by Location 2026-12-07", one tab per store, sent to TJ and you today')
stores=[('Sandy',129,[('Not counted in 60+ days',33),('Customer entry on a unit in stock',21),('Also on the Sold Sheet',15),('Empty or stray row',15),('Quantity problem',12)]),
        ('Springville',199,[('Blank required field',44),('Out Date problem',43),('Not counted in 60+ days',41),('Odd characters / spaces',29),('Same serial in two places',18)]),
        ('St. George',159,[('Not counted in 60+ days',47),('Count mark is not a checkmark',23),('Customer entry on a unit in stock',13),('Odd characters / spaces',13),('Status conflict',12)])]
for i,(nm,tot,items) in enumerate(stores):
    x=0.6+i*4.1
    rect(s,x,1.9,3.85,4.2,LIGHT); rect(s,x,1.9,3.85,0.08,ORANGE)
    tb(s,x+0.25,2.1,3.4,0.5,nm,size=18,bold=True,color=NAVY)
    tb(s,x+0.25,2.55,3.4,0.8,[{'runs':[(str(tot),{'size':36,'bold':True,'color':NAVY}),('  items',{'size':14,'color':GRAY})]}])
    tb(s,x+0.25,3.45,3.45,2.6,[{'runs':[(f'{v}',{'bold':True,'color':ORANGE}),(f'   {lab}',{})],'size':12,'space':7} for lab,v in items])
tb(s,0.6,6.25,12.1,0.7,[{'runs':[('Across all three stores: ',{'bold':True,'color':NAVY}),('121 items not counted in 60+ days, 30 serials listed in two places, 27 status conflicts, 23 items also on the Sold Sheet. None were marked done as of the evening of 2026-12-07.',{})]}],size=13)
notes(s,"""Today I gave each location its own checklist tab with the row, the problem, and what to check.
Sandy has 129 items, Springville 199 and St. George 159, 487 in all. The top issue at every store is items with no count in more than 60 days. Weekly Friday counts will clear most of those.
Springville's list is long mostly because of blank fields and Out Date cells that hold "FALSE" from the old layout. Those are quick fixes.
TJ is already working through St. George with that team. He pointed out they're limited in what they can fix while the structure is locked, and he's right. That's why I'm proposing designated editors at each location.""")

# ---------- 9 Names on record
s=base('Names on the record','Only where the row itself names a person. Sources are the 2026-12-02 snapshot, the live sheet and the checklists')
table(s,0.6,1.8,12.13,[2.55,5.0,1.9,2.68],[
    ['Unit','What the record shows','Name on the row','Source'],
    ['SVL65-2HC KBCZ021CKSLJ39891','Pending at Springville (Wasatch Equip Rental, now Sold) while On Hand at St. George','Salesman: DAVE','Springville Equipment r84 (snapshot)'],
    ['SVL75-3HCC KBCZ053CCT1D54665','Sales Order at St. George (Paul R. Gooch) while On Hand at Springville','Salesman: CHRIS','St George Equipment r65 (snapshot)'],
    ['KBCZ053CVS1L48918','Sold Sheet: SVL75-3HFCC dealer transfer. Sandy tab still shows it On Hand as KX018-4R1','SEAVER','Sold Sheet r2136'],
    ['SVL75-3HCC KBCZ053CHT1D54663','Sold Sheet: dealer transfer. St. George tab still shows it On Hand','CORY','Sold Sheet r2038; St George r88'],
    ['SCL1000 KBXLCA1UJSLJ21973','Sold Sheet "Documents sent to Customer"; Kubota still shows it available','Dave','Sold Sheet r2096'],
    ['RTV520-H A5KA1DGACTG032559','Sold Sheet "Delivered"; Kubota still shows it available','Skip','Sold Sheet r2148'],
    ['SSV65PHRC KBCZ131CJTGB28794','Sold Sheet "sold Not Delivered"; Kubota still shows it available','KENNY','Sold Sheet r2004'],
    ['RTVXG850 A5KH1RGNERG054737','Sold Sheet "Transfered to sandy", "Picked up by TJ"; on no store tab; Kubota still shows it at St. George','Skip (note names TJ)','Sold Sheet r1941'],
    ['K7441-100','Sold Sheet note "sold to JL concrete by dave a."; still On Hand on St. George Loose Attachments','dave a. (note)','Sold Sheet r774; St. George Loose r145'],
],size=10.5,hsize=11,rowh=0.42)
tb(s,0.6,6.1,12.13,0.85,[{'runs':[('A salesperson on a row owns that deal; it does not show who typed the entry. ',{'bold':True}),('Attachments marked On Hand but carrying a salesperson and customer: SKIP 5 and VICTOR 1 (Sandy), DAVID 2 and JORDAN 1 (Springville), CORY 4 and CHRIS 3 (St. George). For exact names on any edit: File > Version history > See version history in Google Sheets shows who changed what and when.',{})]}],size=11,color=DARK)
notes(s,"""You asked whether we can say who made the errors. I've kept this to the record. I only list a name where the row itself shows it: a Salesman column, a name on the Sold Sheet row, or a note.
A name here means that person is the salesperson on the deal, so they are the right person to confirm what happened. It doesn't prove they typed the entry, and I'm not presenting it as blame.
Most changes in the old workbook can't be traced from the sheet alone. Google Sheets keeps a full version history (File, Version history, See version history) that shows who edited each cell and when. If you'd like exact names for any example in this deck, I can pull them from the version history before we decide anything.
The point of this slide is that today nobody is clearly responsible for keeping a store's tab right. Designated editors fix that.""")

# ---------- 10 What changed
s=base('What changed in the sheet, and what didn\'t')
rect(s,0.6,1.5,7.3,5.3,LIGHT); rect(s,8.15,1.5,4.58,5.3,LIGHT)
tb(s,0.85,1.65,6.9,0.5,'Changed',size=18,bold=True,color=NAVY)
ch=['All three stores use the same columns in the same order. Branch is the store; Location is the spot on the lot.',
    'Dropdowns for model, status, branch and location; a calendar for dates; light red marks a missing required field.',
    'Since 2026-12-03, only TJ and I can add, move or delete rows, columns and tabs.',
    'Count history is kept per unit in one column, e.g. "2026-11-16: Yes; 2026-11-20: Yes; 2026-12-04: No", instead of a new checkbox column for every count.',
    'The Review tab flags issues live (199 of the 204 logged are still open).',
    'A Salesman column was added to the Sold Sheet.',
    'A dated backup is saved before every change (17 in Drive so far). The original tabs are kept, hidden, as "(old layout)".']
tb(s,0.85,2.2,6.9,4.5,[{'text':t,'bullet':True,'size':13,'space':7} for t in ch])
tb(s,8.4,1.65,4.2,0.5,'Unchanged',size=18,bold=True,color=NAVY)
un=['Same Google Sheet, same link. TJ still owns it.',
    'Everyone can still update dates, status, location, customer, notes and counts.',
    'Sold Sheet, We Owe, Used Equipment and the request tabs were left as they were.',
    'Friday counts at every location.']
tb(s,8.4,2.2,4.15,2.9,[{'text':t,'bullet':True,'size':13,'space':7} for t in un])
tb(s,8.4,4.95,4.15,1.8,[{'runs':[('Open concerns: ',{'bold':True,'color':ORANGE}),('adding new units and moving mounted attachments now go through TJ or me, and TJ reported a phone editing problem on 2026-12-02. The next slide addresses the first; I\'d like to test the second with TJ from a phone.',{})]}],size=12)
notes(s,"""Here's what actually changed. The layout is consistent across stores, most fields are dropdowns, and the structure is locked to TJ and me.
What did not change: it's the same sheet and the same link, TJ owns it, and everyone can still update everything they update day to day.
I want to be upfront about the two real costs. First, new units and mounted attachments now have to go through TJ or me, which slows the stores down as things get busy. TJ raised that, and he's right. Second, TJ couldn't edit from his phone on 2026-12-02. I'd like to sit down with him and test from a phone so we know it works for the yard.
The backups mean nothing has been lost. Every version is saved and dated in Drive.""")

# ---------- 11 Proposal
s=base('Proposed process: controlled editing at each location','From my 2026-12-07 reply to TJ, which builds on his suggestion of editing access for a few people per location')
steps=[('1','Designated editors','One or two people at each location can add and move lines. Everyone else keeps updating dates, status and location.'),
       ('2','New wholegoods the day they arrive','The location\'s editor adds each new unit or attachment under the correct model section, with serial, intake date, location and all requested information.'),
       ('3','Mounted attachments stay on record','When an attachment is installed, the editor adds it to the unit\'s Wholegood Attachments column and marks the attachment line as mounted instead of deleting it, so we keep the history.'),
       ('4','Weekly review, by location','I check the sheet every week against the Review tab and Kubota\'s AVAIL lists and follow up with each location on anything that doesn\'t match. Friday counts continue.')]
for i,(n,h,t) in enumerate(steps):
    x=0.6+(i%2)*6.15; y=1.95+(i//2)*2.4
    rect(s,x,y,5.95,2.2,LIGHT)
    c=rect(s,x+0.25,y+0.25,0.6,0.6,NAVY,shape=MSO_SHAPE.OVAL)
    tb(s,x+0.25,y+0.25,0.6,0.6,n,size=20,bold=True,color=WHITE,align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
    tb(s,x+1.05,y+0.25,4.7,0.5,h,size=16,bold=True,color=NAVY)
    tb(s,x+1.05,y+0.78,4.7,1.4,t,size=13)
notes(s,"""This is the plan I sent TJ today, and it lines up with what he suggested: editing access for a few people at each location, with accountability.
One: one or two designated editors per location who can add and move lines. Everyone else keeps updating values like they do now.
Two: new wholegoods get added under the right model section the day they arrive. The Kubota check showed why that matters. Most of the 17 Sandy units missing from our sheet were invoiced in the last week.
Three: when an attachment is mounted, we record it on the unit and mark the attachment line as mounted instead of deleting it, so we never lose track of it.
Four: I review the sheet weekly against the Review tab and Kubota's lists, and follow up with each location.
This keeps the stores in charge of their own yards, which was TJ's concern, while making sure someone is responsible for each store's tab.""")

# ---------- 12 Ask
s=base('What I need from you')
tb(s,0.6,1.5,7.0,5.3,[
   {'runs':[('1.  Your support for the process',{'bold':True,'color':NAVY})],'size':17,'space':3},
   {'text':'So the stores hear one consistent message from you, TJ and me, especially when someone asks to go back to the old way.','size':14,'space':14},
   {'runs':[('2.  Designated editor names for each location',{'bold':True,'color':NAVY})],'size':17,'space':3},
   {'text':'One or two per store. I\'ll set up their access and go over the process with each of them.','size':14,'space':14},
   {'runs':[('3.  Each location works its checklist',{'bold':True,'color':NAVY})],'size':17,'space':3},
   {'text':'Starting with the Kubota mismatches: the 23 missing units, the 9 sold-but-available items, and the wrong store and model entries.','size':14,'space':14},
   {'runs':[('4.  A check-in after two Friday counts',{'bold':True,'color':NAVY})],'size':17,'space':3},
   {'text':'After 2026-12-11 and 2026-12-18, we review the Review tab and the checklists together and adjust if needed.','size':14}])
rect(s,8.0,1.6,4.73,4.6,LIGHT); rect(s,8.0,1.6,4.73,0.08,ORANGE)
tb(s,8.3,1.8,4.2,0.5,'Designated editors',size=17,bold=True,color=NAVY)
for i,st in enumerate(['Sandy','Springville','St. George']):
    y=2.55+i*1.15
    tb(s,8.3,y,4.2,0.4,st,size=14,bold=True)
    rect(s,8.3,y+0.62,4.1,0.015,GRAY)
notes(s,"""Here's what I need from you.
First, your support. This only works if you, TJ and I give the stores the same message.
Second, names. Who do you and TJ want as the designated editor, or two, at Sandy, Springville and St. George? Once I have names, I'll set up their access and walk each of them through it.
Third, I'd like each location to work its checklist, starting with the Kubota mismatches, because those are the ones that can cause a bad quote or a lost unit.
Fourth, let's check in after the next two Friday counts, 2026-12-11 and 2026-12-18, and adjust anything that isn't working.
I'm open to changing any part of this. What I want to avoid is going back to a sheet with no rules, because the records show where that led.""")

prs.save('/workspace/bec-deck/Wholegoods_Inventory_Review_2026-12-07.pptx')
print('ok',len(prs.slides))
