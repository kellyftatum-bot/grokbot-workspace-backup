# "Parity has a price tag" LinkedIn carousel, 1080x1350 x5 + PDF.
# Figures verified live on https://defensestackhq.com/county-prices/ Fri Oct 30, 2026 09:09 AM MT (page footer: "Checked Oct 26, 2026").
# Policy lines verified same time on https://defensestackhq.com/about/.
# One county's own stack is shown (no county-vs-county comparison or ranking).
import sys;sys.path.insert(0,'.')
from ds_lib import *
W,H,M=1080,1350,70
SRC="defensestackhq.com/county-prices, compiled from county agendas, minutes and board documents (checked Oct 30, 2026)."
SRCW="Wayne County, NY Public Safety Committee agenda, Oct 7, 2025 (PD10RES01, PD10RES03), via defensestackhq.com/county-prices."
def base(n):
    im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im);y=header(im,d,W,M,40,360);return im,d,y+40
outs=[]
def fin(im,d,src,n,url="DEFENSESTACKHQ.COM/COUNTY-PRICES",y=0):
    top=footer(d,M,W,H,src,f"{n}/5",url);assert y<top-4,(n,y,top)
    o=f"parity-{n}.png";save(im,o);outs.append(o)
# 1 cover
im,d,y=base(1);y+=60
y=headline(d,M,W,y,["PARITY","HAS A","PRICE TAG."],150)+50
y=para(d,M,W,y,"Vendors know what every county pays. Public defense offices usually don't.",40,600,WH)+24
y=para(d,M,W,y,"So we publish what counties actually pay, from public records.",34,500,SOFT)
fin(im,d,SRC,1,y=y)
# 2 scope
im,d,y=base(2)
y=headline(d,M,W,y,["THE RECEIPTS,","SO FAR."],100)+40
y=card(d,M,W,y,[("Public contract entries","36","",None),("Tools · categories","17 · 4","",None),("Verified against the county's own records","33 of 36","","The rest are clearly marked.")],big=96)+30
y=para(d,M,W,y,"Unknown dates and seat counts say \"Not stated\". Rows with caveats are flagged in red.",30,500,SOFT)
fin(im,d,SRC,2,y=y)
# 3 one county's stack
im,d,y=base(3)
y=headline(d,M,W,y,["ONE OFFICE.","THREE LINE ITEMS."],96)+20
y=para(d,M,W,y,"Wayne County, NY public defender, approved Oct 7, 2025:",30,600,SOFT)+16
y=card(d,M,W,y,[("JusticeText · AI transcription","$13,500","/yr","Office-wide license renewal, Dec 2025 to Nov 2027"),
                ("Westlaw · legal research","$126,181.08","total","Nov 1, 2025 to Oct 31, 2028"),
                ("NYSDA · case management","$28,265","one year","23 user licenses, Dec 5, 2025 to Dec 4, 2026")],big=78,pad=22)
fin(im,d,SRCW,3,y=y)
# 4 why
im,d,y=base(4);y+=20
y=headline(d,M,W,y,["YOU CAN'T ARGUE","FOR PARITY","WITHOUT THE NUMBERS."],96)+50
y=bullets(d,M,W,y,[("Every price links to its record.","Board resolutions, agenda items, contract packets."),
                   ("Ambiguous? We say so.","A caveat sits next to the number. No guessing."),
                   ("Not for sale.","No vendor can pay to change our prices, sources or notes.")],38)
fin(im,d,"defensestackhq.com/about (\"How we verify\") and /county-prices (checked Oct 30, 2026).",4,y=y)
# 5 CTA
im,d,y=base(5);y+=60
y=headline(d,M,W,y,["SEE ALL 36.","SEND US","THE ONE WE MISSED."],110)+50
y=para(d,M,W,y,"Know a public defender tech contract we haven't listed? Send the county, the vendor and a link to the public record.",36,600,WH)+30
y=para(d,M,W,y,"Prices change. Confirm with the vendor and source record. Not legal advice.",28,500,SOFT)
fin(im,d,SRC,5,y=y)
ims=[Image.open(o).convert('RGB') for o in outs];ims[0].save('parity-carousel.pdf',save_all=True,append_images=ims[1:],resolution=150)
