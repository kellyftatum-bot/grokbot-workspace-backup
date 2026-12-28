import cv2,numpy as np
s=cv2.imread('src.jpg');g=cv2.imread('gen.jpg')
sift=cv2.SIFT_create(4000)
k1,d1=sift.detectAndCompute(cv2.cvtColor(s,cv2.COLOR_BGR2GRAY),None)
k2,d2=sift.detectAndCompute(cv2.cvtColor(g,cv2.COLOR_BGR2GRAY),None)
m=cv2.BFMatcher().knnMatch(d1,d2,k=2);good=[a for a,b in m if a.distance<0.7*b.distance]
# restrict to face/shirt region of source (person)
P1=np.float32([k1[a.queryIdx].pt for a in good]);P2=np.float32([k2[a.trainIdx].pt for a in good])
sel=(P1[:,0]>300)&(P1[:,0]<750)&(P1[:,1]>80)
M,inl=cv2.estimateAffinePartial2D(P1[sel],P2[sel],ransacReprojThreshold=3)
print(len(good),sel.sum(),inl.sum(),M, 'scale',np.hypot(M[0,0],M[0,1]))
np.save('M.npy',M)
