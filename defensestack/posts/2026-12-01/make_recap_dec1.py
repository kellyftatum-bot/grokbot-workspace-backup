# Dec 1 recap carousel ("36 contracts. 33 verified against county records."), 1080x1350 x5 + PDF.
# Every value in FIELDS marked [FILL] is a placeholder: re-verify on https://defensestackhq.com/county-prices/ the day of
# posting, fill in, set DRAFT=False, rerun. Unfilled fields render in bright red with a DRAFT tag.
import sys;
from ds_lib import *
DRAFT=False
FIELDS=dict(
  CHECKED="Dec 1, 2026; site data as of Nov 30, 2026",
  TOTAL="48",
  VERIFIED="44 of 48",
  TOOLS_CATS="21 · 5",
  NEW_COUNT="2 NEW",
  NEW_ITEMS=[("Albany County, NY · Axon Justice Premier Plus","NTE $800,765","Oct 1, 2026 to Dec 31, 2034 · County Legislature Resolution 358, Oct 13, 2026"),("Kane County, IL · JusticeText","$43,650/yr","3-year site-wide license, Sep 2026 to Aug 2029 · County Board Resolution 26-476, Oct 13, 2026")],
  LESSON="Seats, term length and scope differ on every contract. Read the source record before you compare a price.",
)
W,H,M=1080,1350,70
def C(v): return RL if (DRAFT and '[FILL' in str(v)) else WH
def base():
    im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im);y=header(im,d,W,M,40,360)+40
    if DRAFT: d.rectangle((M,y-30,M+300,y+8),fill=RED);d.text((M+150,y-11),"TEMPLATE · DRAFT",font=f(22,850),fill=WH,anchor='mm')
    return im,d,y+30
SRC=lambda: f"defensestackhq.com/county-prices, from county agendas, minutes and board documents (checked {FIELDS['CHECKED']})."
outs=[]
def fin(im,d,n,y,src=None):
    top=footer(d,M,W,H,src or SRC(),f"{n}/5");assert y<top-4,(n,y,top);o=f"recap-{n}.png";save(im,o);outs.append(o)
im,d,y=base();y+=40
y=headline(d,M,W,y,[f"{FIELDS['TOTAL']} CONTRACTS.",f"{FIELDS['VERIFIED'].split()[0]} VERIFIED","AGAINST COUNTY","RECORDS."],120)+40
y=para(d,M,W,y,"Every row links to the public record it came from.",36,600,SOFT);fin(im,d,1,y)
im,d,y=base()
y=headline(d,M,W,y,["WHERE THE","TRACKER STANDS."],100)+40
y=card(d,M,W,y,[("Public contract entries",FIELDS['TOTAL'],"",None),("Tools tracked · categories",FIELDS['TOOLS_CATS'],"",None),("Verified against the county's own records",FIELDS['VERIFIED'],"",None)],big=90);fin(im,d,2,y)
im,d,y=base()
y=headline(d,M,W,y,[FIELDS['NEW_COUNT'],"RECEIPTS."],100)+30
y=card(d,M,W,y,[(a,b,"",c) for a,b,c in FIELDS['NEW_ITEMS']],big=64,pad=22);fin(im,d,3,y)
im,d,y=base();y+=20
y=headline(d,M,W,y,["WHAT THE","RECORDS SHOW."],100)+40
y=para(d,M,W,y,FIELDS['LESSON'],44,700,C(FIELDS['LESSON']));fin(im,d,4,y)
im,d,y=base();y+=40
y=headline(d,M,W,y,["GET NEW COUNTY","CONTRACTS","WEEKLY."],110)+40
y=para(d,M,W,y,"Free newsletter. Know a contract we missed? Send the public record.",36,600,WH)+30
y=para(d,M,W,y,"Prices change. Confirm with the vendor and source record. Not legal advice.",28,500,SOFT);fin(im,d,5,y)
ims=[Image.open(o).convert('RGB') for o in outs];ims[0].save('recap-carousel.pdf',save_all=True,append_images=ims[1:],resolution=150)
