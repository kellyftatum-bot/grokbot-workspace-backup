from reportlab.lib.pagesizes import letter
from reportlab.platypus import *
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib import colors
s=getSampleStyleSheet();P=lambda t,st='Normal':Paragraph(t,s[st])
d=SimpleDocTemplate("sample-invoice-patchwork.pdf",pagesize=letter,topMargin=40)
e=[P('<font color="#b00020" size=20><b>SAMPLE INVOICE</b></font>'),Spacer(1,8),
P('<b>PatchWork</b><br/>Kelly Ferguson, Founder<br/>Salt Lake City &amp; West Jordan, UT<br/>admin.patchwork@agentmail.to · https://patchworkhelp.com'),Spacer(1,10),
Table([[P('<b>Bill to:</b><br/>Sample Customer<br/>Example Small Business'),P('<b>Invoice #:</b> SAMPLE-0001<br/><b>Date:</b> Oct 26, 2026<br/><b>Due:</b> On receipt<br/><b>Statement descriptor:</b> PATCHWORK')]],colWidths=[270,250]),Spacer(1,14)]
rows=[["Description","Qty","Unit price","Amount"],
["Basic website package: mobile-friendly one-pager","1","$750.00","$750.00"]]
inc=["Business name, hours, address, phone, and real photos","Click-to-call button and simple contact form","Basic on-page titles, headings, and Google Maps embed","One to two rounds of revisions after first preview","Handoff of live site or files (customer owns it)"]
rows+=[["   - Included: "+i,"1","Included","$0.00"] for i in inc]
rows+=[["","","Subtotal","$750.00"],["","","Tax*","$0.00"],["","","Total due","$750.00"]]
t=Table(rows,colWidths=[330,40,75,75])
t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#222')),('TEXTCOLOR',(0,0),(-1,0),colors.white),('FONTSIZE',(0,0),(-1,-1),9),('ALIGN',(1,0),(-1,-1),'RIGHT'),('LINEBELOW',(0,1),(-1,-4),0.3,colors.grey),('FONTNAME',(2,-1),(-1,-1),'Helvetica-Bold'),('LINEABOVE',(2,-3),(-1,-3),1,colors.black)]))
e+=[t,Spacer(1,14),P('<b>Payment terms:</b> Payable by card via Stripe. Due on receipt.'),
P('*Tax not applicable unless confirmed.'),
P('Not included in the basic package: logo design, online stores/booking systems/custom apps, long-form copywriting, domain and hosting fees. Optional monthly updates are quoted separately ($50-$150/month).'),Spacer(1,30),
P('<font color="#b00020"><b>Sample invoice showing PatchWork\'s standard services and pricing. Not a record of a completed sale.</b></font>')]
d.build(e)
