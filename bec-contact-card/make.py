from reportlab.lib.pagesizes import inch
from reportlab.pdfgen import canvas
rows = [
("Abby Borsom","","218","Service",""),
("Adam West","","225","Accounting",""),
("Andy Lambrose","385-302-0932","106","Springville Mgr",""),
("Austin Wiley","","104","Springville Parts",""),
("Brendon Pugh","801-875-7186","","Tech",""),
("Chris Wood","435-990-1126","","Sales","Cedar City/St. G."),
("Cory Hansen","385-255-0087","","St. George Mgr",""),
("Dave Anderson","801-971-5193","","Sales","Herriman-Pl. Grove"),
("Jason Duchow","385-253-2553","217","Service Mgr",""),
("Jessica Hampton","801-918-4922","221","Rental/Sales",""),
("John Knudsen","","216","Service",""),
("Jordan Mcanarney","801-554-7740","","Sales","East Side"),
("Kaden Valerio","385-695-9363","","Sales","Lindon-Beaver"),
("Kara Lamb","","219","Accounting",""),
("Kelly Ferguson","","226","General Admin",""),
("Kenny Owens","385-695-0069","","Sales","West Side"),
("Laura Dickson","801-230-9159","213","Parts Mgr",""),
("Mark Hooton","435-218-7283","","Service","St. George"),
("Mark Eddy","801-550-1799","","Driver",""),
("Monika Griff","","224","Accounting","Screen Calls"),
("Randy Adams","801-750-5786","","Sales","North of Valley"),
("Ryan McFate","801-472-3869","","Yard",""),
("Ryley Helco","","214","Parts",""),
("Scott","801-584-9041","222","Gen. Mgr","Screen Calls"),
("Seaver Mounarath","","228","Financing",""),
("Skip Francone","385-434-8958","220","Sales","Gov't Contracts"),
("TJ Lark","385-281-3422","227","Parts & Service Dir",""),
("Victor Baert","801-875-7182","223","Tractor/Used Sales",""),
("Wendell Flores","","215","Parts",""),
]
mains = [("Parts","651"),("Service","652"),("Sandy Main","801-566-8891"),("Springville Main","801-489-0593"),("St. George Main","435-218-7283")]
W,H = 5*inch, 3*inch
c = canvas.Canvas("BEC_Employee_Contact_Card_3x5.pdf", pagesize=(W,H))
m = 0.14*inch
c.setFont("Helvetica-Bold",8); c.drawCentredString(W/2, H-m-6, "EMPLOYEE CONTACT LIST")
half = (W-2*m)/2
cols = [0,52,93,106]  # name, cell, ext, role
rh = 8.2
def block(x0, data, y):
    c.setFont("Helvetica-Bold",5.2)
    for t,dx in zip(["Name","Cell","Ext","Role / Notes"],cols): c.drawString(x0+dx,y,t)
    c.setLineWidth(0.3); c.line(x0,y-1.5,x0+half-6,y-1.5)
    y -= rh
    for i,(n,p,e,r,note) in enumerate(data):
        if i%2==0:
            c.setFillGray(0.9); c.rect(x0-1,y-1.8,half-5,rh,stroke=0,fill=1); c.setFillGray(0)
        c.setFont("Helvetica-Bold",5.2); c.drawString(x0,y,n)
        c.setFont("Helvetica",5.2); c.drawString(x0+cols[1],y,p); c.drawString(x0+cols[2],y,e)
        txt = r + (" - "+note if note else "")
        c.setFont("Helvetica",4.6); c.drawString(x0+cols[3],y,txt)
        y -= rh
    return y
top = H-m-17
left = rows[:15]; right = rows[15:]
block(m, left, top)
y = block(m+half+3, right, top)
# mains under left column
y = top - rh*16 - 3
c.setFont("Helvetica-Bold",5.2); c.drawString(m,y,"Departments & Main Lines"); c.line(m,y-1.5,m+half-6,y-1.5)
y -= rh
for i,(n,v) in enumerate(mains):
    c.setFont("Helvetica-Bold",5.2); c.drawString(m + (i%2)*half/2, y, n)
    c.setFont("Helvetica",5.2); c.drawString(m + (i%2)*half/2 + 46, y, v)
    if i%2==1: y -= rh
c.save()
