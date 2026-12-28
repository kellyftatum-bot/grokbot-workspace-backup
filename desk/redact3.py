import cv2,numpy as np
S=4000/1024
def q(*p): return (np.array(p,float)*S).astype(np.int32)
def r(x0,y0,x1,y1): return q((x0,y0),(x1,y0),(x1,y1),(x0,y1))
cfg={
 'a':[ q((0,117),(545,148),(545,195),(0,164)),     # tabs, url, bookmarks
       r(30,192,100,209),                         # deliver-to name/address
       q((650,150),(1024,113),(1024,158),(650,180)), # gmail tabs+url
       r(686,316,726,462),                        # label names
       r(776,256,948,465),                        # senders/subjects
       r(966,186,1024,445),                       # open email
     ],
 'b':[ q((120,268),(545,278),(545,307),(120,299)),
       r(155,313,196,325),
       q((545,278),(985,268),(985,288),(545,297)),
       r(563,388,594,480),
       r(618,350,712,482),
       r(712,312,842,462),
       r(720,485,790,495),
     ]}
for k,polys in cfg.items():
  im=cv2.imread(f'{k}_o.png')
  for p in polys: cv2.fillPoly(im,[p],(0,0,0))
  cv2.imwrite(f'{k}_redacted.jpg',im,[cv2.IMWRITE_JPEG_QUALITY,92])
  cv2.imwrite(f'{k}_prev.jpg',cv2.resize(im,(1024,768),interpolation=cv2.INTER_AREA))
