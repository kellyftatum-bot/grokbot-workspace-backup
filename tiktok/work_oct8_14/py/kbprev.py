import sys
from PIL import Image, ImageOps
P=dict(ckphoto='/workspace/tiktok/work_oct8_14/frames/photo_chickens_full.jpg', dogphoto='/workspace/tiktok/work_oct8_14/frames/photo_dog_full.jpg')
def frame(src,c,mirror=False):
    im=ImageOps.exif_transpose(Image.open(P[src])).convert('RGB'); sc=3200/max(im.size); im=im.resize((round(im.width*sc),round(im.height*sc)))
    if mirror: im=ImageOps.mirror(im)
    Wi,Hi=im.size; x,y,h=c; ch=h*Hi; cw=ch*9/16
    if cw>Wi: cw=Wi; ch=cw*16/9
    cx=min(max(x*Wi,cw/2),Wi-cw/2); cy=min(max(y*Hi,ch/2),Hi-ch/2)
    return im.resize((270,480),box=(cx-cw/2,cy-ch/2,cx+cw/2,cy+ch/2))
items=eval(sys.argv[1]); out=sys.argv[2]
ims=[frame(*it) for it in items]
c=Image.new('RGB',(270*len(ims),480))
for i,im in enumerate(ims): c.paste(im,(i*270,0))
c.save(out)
