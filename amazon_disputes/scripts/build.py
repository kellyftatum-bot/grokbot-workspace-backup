import json, csv
from docx import Document
from docx.shared import Pt, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
O=json.load(open('/workspace/amazon_disputes/orders.json'))
BASE='/workspace/amazon_disputes/'
ADDR=['Kelly Ferguson','3790 W 3200 S','West Valley City, UT 84120-2113']
ITEMS={
'111-2182041-3189054':'16 clothing items (undershirts, flannel shirts, sweatshirts, polo shirts), $1.00 each',
'111-3072620-6607425':"8 women's cardigans and tops, $1.99 each",
'111-3134530-3558626':"1 women's sherpa fleece jacket, $1.00",
'111-3748471-7782610':"1 women's Christmas lounge short set, $1.88",
'111-3884672-4437845':"7 men's waffle knit polo shirts, $1.99 each",
'111-4782534-9584269':"7 men's DAORBT sweatsuit/track suit sets, $1.53-$2.45 each",
'111-8320147-1230661':"10 women's sweatshirts and sweaters, $1.98-$1.99 each",
'114-2252302-6103426':"14 men's clothing items (quarter-zips, hoodies, jacket, Christmas shirts and pajamas, balaclava hoodies), $1.00 each",
'114-3049471-6990619':"2 women's blouse/cardigan tops, $1.99 each",
'114-5316490-0761011':"3 women's DAORBT sweaters/sweatshirts, $1.65-$1.76 each",
'114-5402470-6353047':"11 women's clothing items (polka-dot sweaters, undershirts), $1.00 each",
'114-5530901-1847469':"1 men's waffle knit polo shirt, $1.99",
'114-7689554-3785851':"3 men's quarter-zip pullovers, $1.99 each",
'114-8106360-4145802':"1 women's Thanksgiving sweatshirt, $1.00 (plus $10.99 shipping)",
'114-8737662-4349869':"2 women's SamLng tops, $1.99 each",
'114-9457743-9721822':"2 men's DAORBT sweatsuit sets, $2.27 and $2.45",
'114-9626293-8555453':"1 women's cashmere turtleneck sweater, $1.99",
}
# categories
NOW_CANCEL=['111-2182041-3189054','114-5402470-6353047']
NOW_DELAY=['114-9626293-8555453']
LATER={'111-3072620-6607425':('December 1 - December 8, 2026','December 8, 2026','December 12, 2026'),
 '114-3049471-6990619':('December 1 - December 8, 2026','December 8, 2026','December 12, 2026'),
 '114-2252302-6103426':('December 8, 2026','December 8, 2026','December 12, 2026'),
 '114-7689554-3785851':('December 8, 2026','December 8, 2026','December 12, 2026'),
 '111-3884672-4437845':('December 2 - December 16, 2026','December 16, 2026','December 20, 2026'),
 '114-5530901-1847469':('December 2 - December 16, 2026','December 16, 2026','December 20, 2026'),
 '114-8737662-4349869':('December 1 - December 8, 2026','December 8, 2026','December 12, 2026')}
EXCL={'111-3134530-3558626':'On time: Amazon shows "Arriving by tomorrow" (as of 11/23/26 print). Not late; no dispute.',
 '111-3748471-7782610':'On time: Amazon shows "Arriving today" (11/23/26). Not late; no dispute.',
 '111-4782534-9584269':'On time: Amazon shows "Arriving today" (11/23/26). Not late; no dispute.',
 '111-8320147-1230661':'On time: Amazon shows "Arriving today" (11/23/26). Not late; no dispute.',
 '114-5316490-0761011':'On time: Amazon shows "Arriving today" (11/23/26). Not late; no dispute.',
 '114-9457743-9721822':'On time: Amazon shows "Arriving today" (11/23/26). Not late; no dispute.',
 '114-8106360-4145802':'Amazon chat agreed on Nov 20, 2026 to refund this order to the card (per chat, not shown in PDF). PDF printed 11/23/26 still shows "Attempting to Cancel" and no refund line. No dispute unless the refund fails to post.'}
REFUND=['114-8106360-4145802']
DRAFTED=NOW_CANCEL+NOW_DELAY+REFUND+list(LATER)
def cardname(o): return ('Visa ending '+o['card']) if o['card']=='3536' else ('Cyprus debit card ending '+o['card'])
def seller(o): return ', '.join(o['sellers'])

def atoz(k):
    o=O[k]; t=o['total']; c=cardname(o)
    head=f"Order {k}, placed November 16, 2026, sold by {seller(o)}: {ITEMS[k]}. Total {t}, paid with my {c}."
    if k in NOW_CANCEL:
        body=(" I asked to cancel this order before it shipped. The order page shows \"Attempting to Cancel,\" and Amazon states the seller typically responds within one business day. The seller has not confirmed the cancellation and has not delivered anything. I do not accept these items. Under the FTC Mail Order Rule, 16 CFR 435.2, a seller that cannot ship within the time it promised must offer me the option to cancel and receive a prompt refund. I reject any delay and cancel this order."
              f" Under the A-to-z Guarantee, I request that Amazon cancel this order and refund the full {t}, including tax, to my original payment method.")
    elif k in REFUND:
        return (f"Order {k}, placed November 16, 2026, sold by {seller(o)}: 1 women's Thanksgiving sweatshirt, $1.00, plus $10.99 shipping. Total {t}, paid with my {c}. "
          "On November 20, 2026, Amazon chat committed to refunding this order to my card, stating: \"Sure thing. For the refund, I will process it back to your card.\" "
          "No refund has been issued. The order has never shipped, and the order page still shows \"Attempting to Cancel.\" "
          "Under the FTC Mail Order Rule, 16 CFR 435.2, a seller that cannot ship within the time it promised must offer cancellation and a prompt refund. I reject any delay and cancel this order. "
          f"I demand the full {t}, including shipping and tax, refunded to my card ending 7378 now, and written confirmation of the refund amount and the date it was issued. Kelly Ferguson")
    elif k in NOW_DELAY:
        body=(" The order page shows \"Delayed, not yet shipped.\" The seller did not ship on time and has not offered me the option to cancel and receive a refund, as the FTC Mail Order Rule, 16 CFR 435.2(b)(1), requires. Under 16 CFR 435.2(c)(5), a seller that fails to offer that option and has not shipped within the required time must treat the order as cancelled and refund promptly. I cancel this order and reject any delay."
              f" Under the A-to-z Guarantee, I request a full refund of {t}, including tax, to my original payment method.")
    else:
        win,last,_=LATER[k]
        body=(f" Amazon promised delivery {'by' if ' - ' not in win else 'between'} {win.replace(' - ',' and ')}. The latest promised date has passed and I have not received this order. [I contacted the seller on (date) and did not get a resolution.] The FTC Mail Order Rule, 16 CFR 435.2, requires a seller to ship within the time it states and, if it cannot, to offer the buyer the option to cancel and receive a prompt refund. The seller did not deliver within the promised time and has not refunded me."
              f" Under the A-to-z Guarantee, I request a full refund of {t}, including tax, to my original payment method.")
    return head+body+" Kelly Ferguson"

def status_basis(k):
    o=O[k]
    if k in NOW_CANCEL: return 'Cancellation requested before shipment; Amazon shows "Attempting to Cancel"; seller has not confirmed; not delivered'
    if k in REFUND: return 'Never shipped (Amazon shows "Attempting to Cancel"); Amazon committed in chat on Nov 20, 2026 to refund this order to my card; no credit has been issued'
    if k in NOW_DELAY: return 'Amazon shows "Delayed, not yet shipped"; seller did not ship on time or offer cancellation; not delivered'
    return f'Promised delivery {LATER[k][0]}; not delivered by the promised date'

def money(x): return float(x.replace('$','').replace(',',''))
cards={}
for k in DRAFTED: cards.setdefault(O[k]['card'],[]).append(k)

def letter_3536(ks):
    tot=sum(money(O[k]['total']) for k in ks)
    L=[]
    L+=ADDR+['[Date]','','[Bank name]','Billing Error Disputes / Billing Inquiries','[Bank billing-error address]','',
      'Re: Billing error notice under the Fair Credit Billing Act, 15 U.S.C. § 1666, and Regulation Z, 12 CFR § 1026.13',
      'Account: Visa ending 3536',f'Statement date: [Statement date]',f'Total disputed: ${tot:.2f}','',
      'To whom it may concern:','',
      f'I am notifying you of billing errors on my Visa account ending 3536. The charges listed below are from Amazon.com for merchandise sold by third-party sellers on orders I placed on November 16, 2026. In each case, the merchandise was not delivered to me in accordance with the agreement made at the time of the transaction, and I have not accepted it. The total disputed is ${tot:.2f}.',
      '[ORDER TABLE]',
      'Under 15 U.S.C. § 1666(b)(3), a billing error includes a charge for "goods or services not accepted by the obligor or his designee or not delivered to the obligor or his designee in accordance with the agreement made at the time of a transaction." Regulation Z, 12 CFR § 1026.13(a)(3), provides the same. Each charge above falls squarely within that definition.',
      'The sellers were also bound by the FTC Mail Order Rule, 16 CFR § 435.2. That rule requires a seller to ship within the time it states, or within 30 days if it states none. If it cannot, the seller must offer the buyer the option to cancel the order and receive a prompt refund. These sellers did not deliver as agreed, and I have cancelled these orders.',
      f'Please correct my account by crediting ${tot:.2f}, together with any finance charges or fees related to these amounts, and send me written confirmation. Under 15 U.S.C. § 1666(a), you must acknowledge this notice in writing within 30 days of receiving it and resolve it within two complete billing cycles, and in no case more than 90 days. Under 15 U.S.C. § 1666a, you may not report these amounts as delinquent while this dispute is pending.',
      'Copies of the Amazon order pages for each order are enclosed.','','Sincerely,','','','Kelly Ferguson','','Enclosures: Amazon order details for each order listed above']
    return L,tot

def letter_7378(ks):
    tot=sum(money(O[k]['total']) for k in ks)
    L=ADDR+['[Date]','','Cyprus Credit Union','Card Disputes','[Card dispute address]','',
      'Re: Dispute of debit card transactions: merchandise not received (Visa Dispute Condition 13.1)',
      'Card: Cyprus debit card ending 7378','Statement date: [Statement date]',f'Total disputed: ${tot:.2f}','',
      'To whom it may concern:','',
      f'I am disputing the charges listed below on my debit card ending 7378. Each charge is from Amazon.com for merchandise sold by third-party sellers on orders I placed on November 16, 2026. The merchandise was not delivered to me as agreed, and I have not accepted it. The total disputed is ${tot:.2f}.',
      '[ORDER TABLE]',
      'Order 114-8106360-4145802 was never shipped. On November 20, 2026, Amazon committed in writing, through its customer service chat, to refund that order to this card: "Sure thing. For the refund, I will process it back to your card." No credit has been issued.',
      'These transactions qualify for a dispute under the Visa Core Rules and Visa Product and Service Rules, Dispute Condition 13.1, Merchandise/Services Not Received, which covers purchases the cardholder did not receive because the merchant was unable or unwilling to provide them.',
      'The sellers were also bound by the FTC Mail Order Rule, 16 CFR § 435.2. That rule requires a seller to ship within the time it states, or within 30 days if it states none. If it cannot, the seller must offer the buyer the option to cancel the order and receive a prompt refund. These sellers did not deliver as agreed, and I have cancelled these orders.',
      f'Please file a Visa dispute for each transaction, credit ${tot:.2f} to my account, and send me written confirmation of the outcome.',
      'Copies of the Amazon order pages for each order are enclosed.','','Sincerely,','','','Kelly Ferguson','','Enclosures: Amazon order details for each order listed above']
    return L,tot

# ---------------- CSV
with open(BASE+'summary.csv','w',newline='') as f:
    w=csv.writer(f)
    w.writerow(['order_number','order_date','seller','items','item_subtotal','shipping','est_tax','grand_total','card_last4','card_label_in_pdf','status_in_pdf','promised_delivery','cancel_requested','dispute_now','notes'])
    for k in sorted(O):
        o=O[k]
        st=o['status']
        prom=st.replace('Arriving ','') if st.startswith('Arriving') else '[MISSING]'
        if prom=='today': prom='today (11/23/26)'
        if prom=='by tomorrow': prom='by tomorrow (11/24/26)'
        if st=='Attempting to Cancel': cr='Y (date [MISSING]); Amazon asked seller to cancel, awaiting seller'
        else: cr='[MISSING] (not shown in PDF)'
        if k in REFUND: dn='Yes - Amazon refund demand now; bank letter if no credit'
        elif k in NOW_CANCEL+NOW_DELAY: dn='Yes - A-to-z now; bank letter once charge posts'
        elif k in LATER: dn=f'Not yet - A-to-z on/after {LATER[k][2]} if not received'
        else: dn='No'
        note=EXCL.get(k,'')
        if k in NOW_CANCEL: note='Cancellation pending seller; nothing shipped per status.'
        if k in REFUND: note='Amazon chat promised refund to card on Nov 20, 2026; Kelly reports no refund received as of Nov 23, 2026.'
        if k in NOW_DELAY: note='Seller missed ship time; strongest Mail Order Rule facts.'
        if k in LATER: note=f'Delivery window not yet passed (latest {LATER[k][1]}).'
        w.writerow([k,o['date'],seller(o),ITEMS[k],o['subtotal'],o['shipping'],o['tax'],o['total'],o['card'],'Visa' if o['card']=='3536' else 'Cyprus Debit',st,prom,cr,dn,note])

# ---------------- MD + DOCX
md=[]; doc=Document()
st=doc.styles['Normal']; st.font.name='Calibri'; st.font.size=Pt(11)
for s in doc.sections: s.left_margin=s.right_margin=Inches(0.9)
def H(t,l=1): md.append('#'*l+' '+t+'\n'); doc.add_heading(t,level=l)
def P(t,bold=False,italic=False):
    md.append(t+'\n'); p=doc.add_paragraph(); r=p.add_run(t); r.bold=bold; r.italic=italic; return p
def TBL(hdr,rows):
    md.append('| '+' | '.join(hdr)+' |'); md.append('|'+'---|'*len(hdr))
    for r in rows: md.append('| '+' | '.join(r)+' |')
    md.append('')
    t=doc.add_table(rows=1,cols=len(hdr)); t.style='Table Grid'
    for i,h in enumerate(hdr):
        c=t.rows[0].cells[i]; c.text=''; c.paragraphs[0].add_run(h).bold=True
    for r in rows:
        cs=t.add_row().cells
        for i,v in enumerate(r): cs[i].text=v
    for row in t.rows:
        for c in row.cells:
            for p in c.paragraphs:
                for run in p.runs: run.font.size=Pt(9)
    doc.add_paragraph()
def QUOTE(t):
    md.append('```text\n'+t+'\n```\n')
    p=doc.add_paragraph(); r=p.add_run(t); r.font.size=Pt(10.5)
    p.paragraph_format.left_indent=Inches(0.3)

H('Amazon Order Disputes: Kelly Ferguson',0) if False else None
doc.add_heading('Amazon Order Disputes: Kelly Ferguson',0); md.append('# Amazon Order Disputes: Kelly Ferguson\n')
P('Prepared November 23, 2026. All 17 orders were placed November 16, 2026. Order facts come from the Amazon order pages printed November 23, 2026.',italic=True)

H('1. All 17 orders at a glance',1)
rows=[]
for k in sorted(O):
    o=O[k]
    if k in NOW_CANCEL+NOW_DELAY: a='File A-to-z now'
    elif k in LATER: a=f'File A-to-z on/after {LATER[k][2]} if not received'
    elif k in REFUND: a='Send Amazon refund demand now (promised Nov 20, not issued)'
    else: a='No dispute: arriving on time'
    rows.append([k,seller(o),o['total'],o['card'],o['status'],a])
TBL(['Order','Seller','Total','Card','Amazon status (11/23/26)','Action'],rows)

H('2. A-to-z Guarantee claims (ready to paste)',1)
P('Where to file: Your Orders > the order > Problem with order (or Get help with order) > request a refund / A-to-z Guarantee claim. Paste the text below into the comments box.')
H('2A. File now',2)
for k in NOW_CANCEL+NOW_DELAY:
    t=atoz(k); assert len(t)<=1000,(k,len(t))
    H(f'Order {k} ({seller(O[k])}, {O[k]["total"]}, card {O[k]["card"]})',3)
    QUOTE(t); P(f'({len(t)} characters)',italic=True)
H('2A-1. Amazon refund demand: promised refund never issued',2)
P('Send in Amazon chat or through the order\'s Problem with order / A-to-z request.')
for k in REFUND:
    t=atoz(k); assert len(t)<=1000,(k,len(t))
    H(f'Order {k} ({seller(O[k])}, {O[k]["total"]}, card {O[k]["card"]})',3)
    QUOTE(t); P(f'({len(t)} characters)',italic=True)
H('2B. File on or after the date shown, only if the order has not arrived',2)
for k in sorted(LATER,key=lambda x:(LATER[x][2],x)):
    t=atoz(k); assert len(t)<=1000,(k,len(t))
    H(f'Order {k} ({seller(O[k])}, {O[k]["total"]}, card {O[k]["card"]}): file on/after {LATER[k][2]}',3)
    QUOTE(t); P(f'({len(t)} characters)',italic=True)

H('3. Card dispute letters (one per card)',1)
P('Send each letter only for charges that have posted to the statement and have not been refunded. Delete any table row for an order that arrives or is refunded before you send, and update the total.')
for card,fn in [('3536',letter_3536),('7378',letter_7378)]:
    ks=sorted(cards[card],key=lambda x:(0 if x in NOW_CANCEL+NOW_DELAY+REFUND else 1,x))
    L,tot=fn(ks)
    title='Visa ending 3536: billing-error notice (Fair Credit Billing Act)' if card=='3536' else 'Cyprus debit card ending 7378: Visa dispute letter'
    H(title,2)
    H('Orders covered',3)
    trs=[[k,'November 16, 2026',seller(O[k]),ITEMS[k],O[k]['total'],status_basis(k)] for k in ks]
    trs.append(['TOTAL','','','',f'${tot:.2f}',''])
    TBL(['Amazon order','Order date','Seller','Items','Amount','Status / basis'],trs)
    H('Letter',3)
    for line in L:
        if line=='[ORDER TABLE]':
            TBL(['Amazon order','Date','Seller','Amount','Basis'],[[k,'11/16/2026',seller(O[k]),O[k]['total'],status_basis(k)] for k in ks]+[['TOTAL','','',f'${tot:.2f}','']])
        else:
            if line=='': md.append(''); doc.add_paragraph(); continue
            P(line, bold=line.startswith('Re:'))

H('4. Orders left out of the drafts',1)
TBL(['Order','Seller','Total','Card','Why'],[[k,seller(O[k]),O[k]['total'],O[k]['card'],EXCL[k]] for k in sorted(EXCL)])

H('5. Legal sources',1)
for s in ['Fair Credit Billing Act, 15 U.S.C. § 1666 (billing errors): https://www.law.cornell.edu/uscode/text/15/1666',
          '15 U.S.C. § 1666a (no adverse credit reporting during dispute): https://www.law.cornell.edu/uscode/text/15/1666a',
          'Regulation Z, 12 CFR § 1026.13 (billing error resolution): https://www.law.cornell.edu/cfr/text/12/1026.13',
          'FTC Mail Order Rule, 16 CFR § 435.2: https://www.law.cornell.edu/cfr/text/16/435.2',
          'Amazon A-to-z Guarantee: https://www.amazon.com/gp/help/customer/display.html?nodeId=GQ37ZCNECJKTFYQV',
          'Visa Core Rules and Visa Product and Service Rules (Dispute Condition 13.1): https://usa.visa.com/content/dam/VCOM/download/about-visa/visa-rules-public.pdf']:
    md.append('- '+s); doc.add_paragraph(s,style='List Bullet')
md.append('')
doc.save(BASE+'Amazon_Disputes_Kelly.docx')
open(BASE+'Amazon_Disputes_Kelly.md','w').write('\n'.join(md))
for k in DRAFTED: print(k,len(atoz(k)))
for c in cards: print(c, cards[c], sum(money(O[k]['total']) for k in cards[c]))
