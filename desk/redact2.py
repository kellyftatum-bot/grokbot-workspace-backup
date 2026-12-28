import cv2,numpy as np
S=4000/1024
def q(*p): return (np.array(p,float)*S).astype(np.int32)
cfg={
 'a':dict(full=[ q((0,116),(545,147),(545,164),(0,133)),   # tabs
                 q((0,135),(545,166),(545,176),(0,145)),   # url
                 q((0,147),(545,178),(545,190),(0,160)),   # bookmarks
                 q((30,193),(115,193),(115,208),(30,208)), # deliver-to address
                 q((655,160),(1024,118),(1024,133),(655,174)), # gmail tabs
                 q((655,174),(1024,134),(1024,146),(655,186)), # gmail url
               ],
          lines=[ q((672,205),(745,205),(745,470),(672,470)),   # labels
                  q((748,185),(955,175),(955,472),(748,472)),   # list
                  q((958,170),(1024,165),(1024,475),(958,475)) ]),
 'b':dict(full=[ q((122,268),(541,268),(541,279),(122,279)),
                 q((122,279),(541,279),(541,288),(122,288)),
                 q((122,288),(541,288),(541,297),(122,297)),
                 q((126,315),(185,315),(185,327),(126,327)),
                 q((544,266),(986,262),(986,276),(544,278)),
                 q((544,278),(986,276),(986,288),(544,290)),
               ],
          lines=[ q((548,310),(602,310),(602,480),(548,480)),
                  q((602,310),(716,310),(716,485),(602,485)),
                  q((716,300),(840,300),(840,485),(716,485)),
                  q((840,296),(980,296),(980,485),(840,485)) ]),
}
for k,c in cfg.items():
  im=cv2.imread(f'{k}_o.png'); g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
  m=np.zeros(g.shape,np.uint8)
  for p in c['full']: cv2.fillPoly(m,[p],255)
  reg=np.zeros_like(m)
  for p in c['lines']: cv2.fillPoly(reg,[p],255)
  ks=cv2.getStructuringElement(cv2.MORPH_RECT,(15,15))
  t=((cv2.morphologyEx(g,cv2.MORPH_BLACKHAT,ks)>14)|(cv2.morphologyEx(g,cv2.MORPH_TOPHAT,ks)>18)).astype(np.uint8)*255
  t&=reg
  t=cv2.morphologyEx(t,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_RECT,(71,11)))
  n,l,st,_=cv2.connectedComponentsWithStats(t)
  for i in range(1,n):
    x,y,w,h,a=st[i]
    if a<60: continue
    cv2.rectangle(m,(x-6,y-5),(x+w+6,y+h+5),255,-1)
  out=im.copy(); out[m>0]=(0,0,0)
  cv2.imwrite(f'{k}_redacted.jpg',out,[cv2.IMWRITE_JPEG_QUALITY,92])
  cv2.imwrite(f'{k}_prev.jpg',cv2.resize(out,(1024,768),interpolation=cv2.INTER_AREA))
