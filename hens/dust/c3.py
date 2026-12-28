import cv2,numpy as np
exec(open('c1.py').read().split('g(im,520')[0])
g(im,500,90,800,340,2.5,10,'c_coop.png',1.4)
lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB)
cl=cv2.createCLAHE(3.0,(8,8)).apply(lab[...,0])
e=cv2.cvtColor(cl,cv2.COLOR_GRAY2BGR)
g(e,500,90,800,340,2.5,10,'c_coopcl.png')
