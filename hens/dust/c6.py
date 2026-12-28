import cv2,numpy as np
exec(open('c1.py').read().split('g(im,520')[0])
g(im,380,460,640,560,4,5,'c_hz.png',1.6)
g(im,560,470,800,640,3,5,'c_hz2.png',1.4)
# difference original vs final
a=cv2.imread('../frame_original.jpg').astype(int); b=cv2.imread('../hens_final.png').astype(int)
d=np.abs(a-b).sum(2)
print('changed px', (d>20).sum(), 'bbox', np.where(d>20)[1].min(), np.where(d>20)[1].max(), np.where(d>20)[0].min(), np.where(d>20)[0].max())
