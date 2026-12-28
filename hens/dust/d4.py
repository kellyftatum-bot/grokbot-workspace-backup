import cv2,numpy as np
exec(open('c1.py').read().split('g(im,520')[0])
g(im,560,330,700,450,4,5,'d_bz.png',1.6)
g(im,480,80,780,360,2.2,10,'d_coop.png',1.5)
lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB)
cl=cv2.createCLAHE(3.0,(8,8)).apply(lab[...,0]); e=cv2.cvtColor(cl,cv2.COLOR_GRAY2BGR)
g(e,400,250,800,520,2.2,10,'d_zonecl.png')
