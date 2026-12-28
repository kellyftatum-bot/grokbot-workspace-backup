import sys,glob
from PIL import Image,ImageDraw,ImageFont
out=sys.argv[1]; files=sys.argv[2:]
W=520; cols=4
ims=[]
for f in files:
    im=Image.open(f).convert('RGB'); im.thumbnail((W,W)); ims.append((f.split('/')[-1],im))
rows=(len(ims)+cols-1)//cols
sheet=Image.new('RGB',(cols*W,rows*(W+30)),'white'); d=ImageDraw.Draw(sheet)
try: ft=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',24)
except: ft=None
for i,(n,im) in enumerate(ims):
    x=(i%cols)*W; y=(i//cols)*(W+30)
    sheet.paste(im,(x,y+30)); d.text((x+5,y+2),n,fill='red',font=ft)
sheet.save(out,quality=85)
