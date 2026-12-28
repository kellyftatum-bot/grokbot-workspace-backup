from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
ss=getSampleStyleSheet()
B=ParagraphStyle('b',parent=ss['Normal'],fontName='Helvetica',fontSize=9.4,leading=12.2,spaceAfter=4)
H=ParagraphStyle('h',parent=B,fontName='Helvetica-Bold',fontSize=10,spaceBefore=5,spaceAfter=2)
T=ParagraphStyle('t',parent=B,fontName='Helvetica-Bold',fontSize=13,leading=16,spaceAfter=4)
L=ParagraphStyle('l',parent=B,leftIndent=14,bulletIndent=2,spaceAfter=2)
S=ParagraphStyle('s',parent=B,fontSize=8.6,leading=11)
def P(t,s=B): return Paragraph(t,s)
doc=SimpleDocTemplate('Cardholder-Rebuttal-Statement-5611090709.pdf',pagesize=letter,leftMargin=50,rightMargin=50,topMargin=42,bottomMargin=42,title='Cardholder Rebuttal Statement - Case 5611090709',author='Kelly Ferguson')
st=[]
st.append(P('Cardholder Rebuttal Statement',T))
hdr=[['Cyprus Credit Union case number','5611090709 (ESC / DL)'],
['Cardholder','Kelly Ferguson, Visa card ending 1224'],
['Merchant / transaction','ATT RETAIL ARC 1711; AT&amp;T case CB863216192901, transaction 96478023 (DBA "IHX SHELL FBR WEST 5")'],
['Amount / posted','$178.80, posted 11/01/2026'],
['AT&amp;T representment dated','November 26, 2026 (claims an "In Store" PIN-verified purchase in South Jordan, UT)']]
t=Table([[P('<b>%s</b>'%a,S),P(b,S)] for a,b in hdr],colWidths=[150,362])
t.setStyle(TableStyle([('GRID',(0,0),(-1,-1),.4,colors.grey),('BACKGROUND',(0,0),(0,-1),colors.HexColor('#eef1f6')),('VALIGN',(0,0),(-1,-1),'TOP'),('TOPPADDING',(0,0),(-1,-1),2),('BOTTOMPADDING',(0,0),(-1,-1),2)]))
st+= [t,Spacer(1,6)]
st.append(P('I am the cardholder. I ask Cyprus Credit Union to reject AT&amp;T\'s representment and to <b>permanently credit the $178.80</b> to my account. AT&amp;T\'s own documents (Exhibits B through J) show that this was not an in-store PIN sale, that I cancelled on time, that I returned every device, and that AT&amp;T has confirmed it received them.'))
st.append(P('1. The sale was not an in-store PIN purchase',H))
st.append(P('AT&amp;T\'s letter says I bought the phones "In Store" in South Jordan, UT "using PIN verified method (Secured Transaction)" (Ex. B). I never went to an AT&amp;T store and never entered a PIN. AT&amp;T\'s representatives came to my home in West Valley City, Utah on Saturday, October 31, 2026 and made the sale there. AT&amp;T\'s own records agree with me:'))
for b in ['<b>Processor record (Ex. D):</b> POS Entry Mode "keyed"; EMV Tags "No Tags"; Card Verification Indicator "False"; Payer Authentication XID and AAV/CAVV fields empty; Device Fingerprint ID "Not Submitted." The record shows the card number keyed in, with no chip data. Nothing in it shows a PIN.',
 '<b>Receipt (Ex. C):</b> the header reads "IHX NWS - QF - SALT LAKE CITY 2 ... US - AT&amp;T Store In Home Experts, SOUTH JORDAN, UT," with store phone (999) 999-9999 and cashier "Lance." An "In Home Experts" receipt is not an in-store PIN sale.',
 '<b>Checkout page (Ex. H):</b> AT&amp;T\'s third exhibit is an illustration of an att.com online checkout. So AT&amp;T has now described this sale three different ways: in a store with a PIN (Ex. B), an in-home receipt (Ex. C), and an online checkout (Ex. H).']:
    st.append(Paragraph(b,L,bulletText='\u2022'))
st.append(P('If AT&amp;T maintains that this was a PIN-verified sale, I ask that it be required to produce the PIN or chip authorization record and a signed store receipt. Its packet contains neither.'))
st.append(P('2. I cancelled on time',H))
st.append(P('AT&amp;T\'s account screen states "Canceled since: 11/04/2026 (Cancel-WNP Port Out)" (Ex. E), and AT&amp;T\'s letter admits that I cancelled on 04-Nov-2026 (Ex. B). The sale was Saturday, October 31, 2026. Under the FTC Cooling-Off Rule, a sale made at the buyer\'s residence for $25 or more can be cancelled before midnight of the third business day, and "business day" means any calendar day except Sunday or a federal holiday (16 CFR 429.0(a), (f); 429.1). The business days were Monday, November 2, Tuesday, November 3, and Wednesday, November 4. On November 4, 2026, I contacted AT&amp;T online and by phone to cancel; my phone log shows an outgoing call to AT&amp;T customer service at 1-800-331-0500 at 4:59 PM Mountain time that day. My November 4 cancellation was timely. It was also well inside AT&amp;T\'s own 14-day return period (Ex. G).'))
st.append(P('3. I returned all of the equipment, and AT&amp;T confirmed it',H))
st.append(P('An AT&amp;T representative collected all three devices at my home on November 13, 2026, at about 8:15 PM, which is day 13 after the October 31 purchase. I have a video of the pickup and will provide it on request (Ex. K). On December 10, 2026, AT&amp;T\'s Office of the President (inquiry 0005657537) wrote that it "Verified that all three AT&amp;T devices were received by our warehouse," applied a $3,531.63 adjustment, and "Confirmed that your account balance is now $0.00 with no additional amount owed" (Ex. A).'))
st.append(P('4. AT&amp;T\'s own policy gives a full refund, and the $178.80 is tax on the returned phones',H))
st.append(P('The policy AT&amp;T supplied says: "You may return or exchange your equipment within 14 days from purchase date ... for a full refund, less any applicable restocking fees," and that "Refunds for returned equipment may be made through the original payment method" (Ex. G). AT&amp;T\'s letter instead says the cancellation is "effective from the next billing cycle" and that I am "not eligible for any refund" (Ex. B). That wording does not appear in the policy quoted in AT&amp;T\'s letter (Ex. B) or in the policy page it attached (Ex. G). The receipt shows two phones at $1,199.99, a subtotal of $2,399.98, a TAX line of $178.80, and "VISA TENDERED 178.80" (Ex. C). The only amount charged to my card is that tax line; the phone prices were on installment plans with a $0.00 down payment (Ex. I). AT&amp;T\'s October 31 order confirmation likewise shows Subtotal $0.00, Taxes $178.80, Total $178.80 (Ex. J). I returned the phones, so the tax on them should be refunded.'))
st.append(P('5. AT&amp;T\'s response form is contradicted by its own packet',H))
for b in ['AT&amp;T checked "Evidence of a signed and/or electronically captured sales slip" (Ex. F). The receipt it provided shows no signature (Ex. C).',
 'AT&amp;T checked "Evidence that an Address Verification Service of Y or M and SIGNED proof of delivery to AVS confirmed address" (Ex. F). Its processor record says "AVS Code: 1 - Not supported by this processor or card type; or AVS is disabled for your account" (Ex. D), and the packet contains no proof of delivery.']:
    st.append(Paragraph(b,L,bulletText='\u2022'))
st.append(P('6. AT&amp;T\'s conclusion contradicts its own evidence',H))
st.append(P('AT&amp;T\'s conclusion says the cardholder "has not reached out in the specific window/time frame for cancellations" (Ex. B, p. 16). Its own account screen and letter record my cancellation on November 4, 2026 (Exs. E and B). It also says I "received and used" the phones, but the "Customer Usage Summary" it attached shows only installment-plan screens (Ex. I), and AT&amp;T has since confirmed that all three devices are back in its warehouse (Ex. A).'))
st.append(P('7. No written notice of my right to cancel was given',H))
st.append(P('The representatives had only a tablet and could not print, so I was not given a paper contract or a paper notice of my right to cancel at my door. The receipt AT&amp;T produced (Ex. C) contains no statement of a three-business-day right to cancel, and AT&amp;T\'s October 31 order email (Ex. J) states none. Federal and Utah law require that notice for a sale made at the buyer\'s home: 16 CFR 429.1(a)-(b) requires a receipt or contract with a bold notice of the right to cancel before midnight of the third business day, plus a notice of cancellation form, and Utah Code 13-11-4(2)(m) and (3)(a) require a conspicuous bold 12-point notice of the right to cancel within three business days on the first page of the purchase documentation for a sale over $25 made away from the seller\'s place of business.'))
st.append(P('Legal basis',H))
for b in ['<b>Billing error, goods not accepted:</b> 15 U.S.C. 1666 (<a href="https://www.law.cornell.edu/uscode/text/15/1666" color="blue">law.cornell.edu/uscode/text/15/1666</a>) and Regulation Z, 12 CFR 1026.13(a)(3) (<a href="https://www.consumerfinance.gov/rules-policy/regulations/1026/13/" color="blue">consumerfinance.gov/rules-policy/regulations/1026/13</a>): a charge for property or services "not accepted by the consumer ... or not delivered ... as agreed." I cancelled the sale, returned the devices, and AT&amp;T has confirmed receiving them.',
 '<b>Claims and defenses against the card issuer:</b> 15 U.S.C. 1666i (<a href="https://www.law.cornell.edu/uscode/text/15/1666i" color="blue">law.cornell.edu/uscode/text/15/1666i</a>). I made a good-faith attempt to resolve this with AT&amp;T, including through its customer service and Office of the President (Exs. A and B), the amount exceeds $50, and the sale took place in Utah.',
 '<b>FTC Cooling-Off Rule:</b> 16 CFR Part 429, sections 429.0 and 429.1 (<a href="https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-429/section-429.1" color="blue">ecfr.gov/current/title-16/chapter-I/subchapter-D/part-429/section-429.1</a>). Under 429.1(g), a seller must refund all payments made within 10 business days after a valid notice of cancellation.',
 '<b>Utah Consumer Sales Practices Act:</b> Utah Code 13-11-4(2)(m) and (3)(a) (<a href="https://le.utah.gov/xcode/Title13/Chapter11/13-11-S4.html" color="blue">le.utah.gov/xcode/Title13/Chapter11/13-11-S4.html</a>).']:
    st.append(Paragraph(b,L,bulletText='\u2022'))
st.append(P('Request',H))
st.append(P('Please reverse AT&amp;T\'s representment and <b>permanently credit $178.80</b> to my card ending 1224. I have enclosed Exhibits A through K and can provide the video of the November 13 pickup.'))
st.append(Spacer(1,10))
sig=Table([[P('Signature: <font color="#0000aa">/s/ Kelly Ferguson</font>',B),P('Date: <font color="#0000aa">12/10/2026</font>',B)],[P('Kelly Ferguson, cardholder',B),P('kelly.f.tatum@gmail.com',B)]],colWidths=[330,182])
sig.setStyle(TableStyle([('TOPPADDING',(0,0),(-1,-1),3)]))
st.append(KeepTogether([sig]))
doc.build(st)
