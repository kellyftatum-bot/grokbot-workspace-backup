
import sys;sys.path.insert(0,'/workspace/defensestack/campaign-2026-11')
from ds_lib import *
ROW=dict(county="Albany County, NY",tool="Axon Justice Premier Plus",amount="Not to exceed $800,765",date="Oct 13, 2026",scope="Oct 1, 2026 to Dec 31, 2034",src="County Legislature Resolution 358 (26-358), passed Oct 13, 2026")
def build(W,H,name,M=70,top=40):
    im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    tall=H>W*1.5
    y=header(im,d,W,M,top+(120 if tall else 0),360,badge="BUDGET SEASON")+(60 if tall else 30)
    tf=f(22,850);d.rectangle((M,y,M+330,y+40),fill=RED);d.text((M+165,y+20),"TEMPLATE · SAMPLE ROW",font=tf,fill=WH,anchor='mm');y+=70
    sq=(W==H)
    y=headline(d,M,W,y,["BUDGET SEASON:","WHAT DID","THIS COUNTY PAY?"] if not sq else ["BUDGET SEASON:","WHAT DID THIS","COUNTY PAY?"],60 if sq else 86)+30
    rows=[("County",ROW['county'],"",None),("Tool",ROW['tool'],"",None),("Amount",ROW['amount'],"",ROW['scope']),("Date approved",ROW["date"],"",ROW["src"])]
    if sq: rows=[("County · Tool",ROW['county'],"",ROW['tool']),("Amount · Date",ROW['amount'],"",ROW["scope"]+" · "+ROW["date"]),("Source record",ROW["src"],"",None)]
    y=card(d,M,W,y,rows,big=42 if sq else 52,pad=12 if sq else 20)
    top2=footer(d,M,W,H,"Albany County Legislature Resolution 358, Oct 13, 2026",None,"DEFENSESTACKHQ.COM/COUNTY-PRICES")
    assert y<top2-4,(name,y,top2)
    save(im,name)
build(1080,1350,'budget-season-template-1080x1350.png')
build(1080,1080,'budget-season-template-1080x1080.png')
build(1080,1920,'budget-season-template-9x16.png',top=40)

