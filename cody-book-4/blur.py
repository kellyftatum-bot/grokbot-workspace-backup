import sys
from PIL import Image,ImageFilter
src,dst=sys.argv[1],sys.argv[2]; im=Image.open(src).convert('RGB')
for b in sys.argv[3:]:
  b=tuple(int(x) for x in b.split(','))
  im.paste(im.crop(b).filter(ImageFilter.GaussianBlur(8)),b)
im.save(dst,quality=92)
