import sys; sys.path.insert(0,'.')
from lib import font
from designs import DESIGNS
from PIL import Image, ImageDraw
OUT="/workspace/stephanies-shirts/designs/"
names=list(DESIGNS); cw=1500; C=4; R=-(-len(names)//C); cells=[]
for i,n in enumerate(names):
    m=Image.open(f"{OUT}{n}/{n}_mockup.png"); m=m.resize((cw,int(m.height*cw/m.width)),Image.LANCZOS); cells.append(m)
ch=cells[0].height+110; S=Image.new("RGB",(cw*C+20*(C+1),ch*R+220),(245,242,236)); d=ImageDraw.Draw(S)
d.text((40,40),f"Stephanie's Shirts — Launch batch ({len(names)} designs) · left: Natural w/ dark ink · right: Black w/ light ink",font=font("archivo",58),fill=(42,31,26))
for i,(n,c) in enumerate(zip(names,cells)):
    x=20+(i%C)*(cw+20); y=170+(i//C)*ch
    S.paste(c,(x,y)); d.text((x+10,y+c.height+18),f"{i+1}. {n}",font=font("archivo",48),fill=(42,31,26))
S.save(OUT+"contact-sheet.png"); print(S.size)
