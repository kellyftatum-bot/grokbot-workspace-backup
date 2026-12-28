from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader, simpleSplit
from PIL import Image
import io
P='/workspace/att_dispute_packet/page%02d.jpg'
W,H=letter
CASE='Case 5611090709 | Visa ending 1224 | $178.80 | AT&T case CB863216192901'
c=canvas.Canvas('Exhibits-5611090709.pdf',pagesize=letter)
c.setTitle('Exhibits - Case 5611090709')
def banner(label,desc,sub=None):
    c.setFillColorRGB(.1,.2,.4); c.rect(36,H-78,W-72,42,fill=1,stroke=0)
    c.setFillColorRGB(1,1,1); c.setFont('Helvetica-Bold',13); c.drawString(44,H-54,f'EXHIBIT {label}  -  {desc}')
    c.setFont('Helvetica',8.5); c.drawString(44,H-69,CASE+('   |   '+sub if sub else ''))
    c.setFillColorRGB(0,0,0)
def img_page(label,desc,page,sub=None):
    im=Image.open(P%page).convert('RGB'); im.thumbnail((1700,1700))
    b=io.BytesIO(); im.save(b,'JPEG',quality=72); b.seek(0)
    banner(label,desc,sub or f'AT&T packet photo, page {page} of 16')
    iw,ih=im.size; maxw,maxh=W-72,H-78-36-30
    s=min(maxw/iw,maxh/ih); w,h=iw*s,ih*s
    c.drawImage(ImageReader(b),(W-w)/2,H-90-h,w,h); c.showPage()
def text_page(label,desc,sub,lines,font=10.5):
    banner(label,desc,sub); y=H-110; c.setFont('Helvetica',font)
    for ln in lines:
        if ln.startswith('##'):
            c.setFont('Helvetica-Bold',font); ln=ln[2:]
        else: c.setFont('Helvetica',font)
        for l in (simpleSplit(ln,c._fontname,font,W-96) or ['']):
            c.drawString(48,y,l); y-=font+4
    c.showPage()
# Index page
text_page('INDEX','Exhibits to Cardholder Rebuttal Statement',None,[
 '##A   AT&T Office of the President email to me, Dec 10, 2026',
 '##B   AT&T Dispute Representment Letter (packet pp. 3 and 16)',
 '##C   AT&T transaction receipt (packet p. 9)',
 '##D   AT&T processor record: entry mode, EMV, AVS, device fingerprint (packet pp. 13, 12, 10)',
 '##E   AT&T account screen: "Canceled since 11/04/2026" (packet p. 5)',
 '##F   AT&T Dispute Response form R01E (packet p. 2)',
 '##G   AT&T Retail Cancellation and Return Policy (packet p. 7)',
 '##H   AT&T "Transaction Checkout Page" (packet p. 6)',
 '##I   AT&T "Customer Usage Summary" (packet pp. 14-15)',
 '##J   AT&T order confirmation email, Oct 31, 2026 (excerpt)',
 '##K   Video of the Nov 13, 2026 device pickup (available on request)',
 '',
 'Exhibits B through I are photographs of the representment packet AT&T sent in response to this dispute.',
 'Case number on all exhibits: 5611090709.'])
# A
text_page('A','AT&T Office of the President email, Dec 10, 2026','Text of email as received; confidentiality footer omitted',[
 'From: Katie Yurco <g06300@president.att-mail.com>',
 'To: kelly.f.tatum@gmail.com',
 'Date: Thursday, December 10, 2026, 22:15 UTC (3:15 PM Mountain Standard Time)',
 'Subject: About AT&T Office of the President Inquiry 0005657537','',
 'Hi Kelly Ferguson,',
 'Thank you for sharing your recent experience with us. We\u2019d like to fill you in on what we\u2019ve done to address the matter.','',
 '##   - Reviewed your wireless account history, including previous customer service interactions and account records.',
 '##   - Verified that all three AT&T devices were received by our warehouse.',
 '##   - Applied a $3,531.63 adjustment on December 10, 2026, to eliminate the remaining account balance.',
 '##   - Confirmed that your account balance is now $0.00 with no additional amount owed.','',
 'We trust this email addresses your concerns. If you have any questions regarding this case, please contact me at (877) 981-3661 ext. 8911, weekdays between 9 AM and 5:30 PM Eastern.',
 'Sincerely,','Katie Yurco','Office of the President','AT&T Services, Inc.','p (877) 981-3661 ext. 8911 | g06300@president.att-mail.com'])
img_page('B','AT&T Representment Letter - "In Store" / PIN claim',3)
img_page('B (cont.)','AT&T Representment Letter - Conclusion',16)
img_page('C','AT&T transaction receipt',9)
img_page('D','AT&T processor record - entry mode, EMV tags, AVS',13)
img_page('D (cont.)','AT&T payment record - Payer Authentication',12)
img_page('D (cont.)','AT&T transaction history - Device Fingerprint',10)
img_page('E','AT&T account screen - cancellation 11/04/2026',5)
img_page('F','AT&T Dispute Response form R01E',2)
img_page('G','AT&T Retail Cancellation and Return Policy',7)
img_page('H','AT&T "Transaction Checkout Page" (att.com checkout illustration)',6)
img_page('I','AT&T "Customer Usage Summary"',14)
img_page('I (cont.)','AT&T "Customer Usage Summary" - second line',15)
text_page('J','AT&T order confirmation email, Oct 31, 2026','Excerpt: text of email body; links and images omitted',[
 'From: AT&T Orders <orders@account.att-mail.com>',
 'To: KELLY.F.TATUM@gmail.com',
 'Date: Oct 31, 2026, 22:12 UTC (4:12 PM Mountain Daylight Time)',
 'Subject: Thank you for your order!','',
 'Thanks for adding a line, Kelly. Here\u2019s a recap of your order.',
 'Samsung Galaxy S26+  Cobalt Violet  256GB  ***.***.9371',
 'AT&T Installment Plan, 36 installments',
 'View your order details and Retail Installment Agreement.','',
 '##Your order details',
 'Order # 50-331000050831375',
 'Subtotal  $0.00',
 'Taxes*  $178.80',
 'Total**  $178.80','',
 'Sign in for details to review your Customer Service Summary.',
 '...',
 'Want to return or exchange something? Check out our policy at att.com/returns.',
])
text_page('K','Video of the Nov 13, 2026 device pickup',None,[
 'A video recording of the AT&T representative collecting all three AT&T devices at my home on',
 'November 13, 2026 at about 8:15 PM is available on request.','',
 'It is not embedded in this PDF because of file size.'])
c.save()
