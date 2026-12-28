import cv2,numpy as np
exec(open('d1.py').read().split("g(ov,550")[0])
g(ov,2150,1250,2420,2000,2.5,20,'d_rcan2.png')
# composite cutout on gray
cut=s.copy(); cut[m==0]=(128,128,128)
g(cut,2150,1250,2420,2000,2.5,20,'d_rcan3.png')
g(cut,2150,1900,2420,2900,1.2,20,'d_rside.png')
g(cut,550,1450,1000,2700,1.0,50,'d_lside.png')
im=cv2.imread('../hens_final.png')
g(im,350,250,800,600,2.4,10,'d_zone.png',)
