import cv2, numpy as np
s=cv2.imread('src.jpg')
m=np.load('gc1_main.npy').copy()
hsv=cv2.cvtColor(s,cv2.COLOR_BGR2HSV).astype(int)
H,S,V=hsv[...,0],hsv[...,1],hsv[...,2]
Hs,Ws=m.shape
yy,xx=np.mgrid[0:Hs,0:Ws]
wood=(H>=5)&(H<=28)&(S>55)&(V>35)
blue=(H>=80)&(H<=118)&(S>35)
# 1 top back rail
xs=np.array([1200,1240,1300,1320,1340,1360,1380,1400,1420,1440,1460,1480,1500,1520,1540,1560,1580,1600,1620,1640,1660,1680,1700,1720,1740,1760,1780,1800,1820,1840,1860,1880,1900,1920,1940,1960,1980,2000,2020,2040,2060,2080,2100,2120,2140,2160,2180,2200,2220,2240,2260,2280,2300,2320])
ys=np.array([1094,1078,1059,1053,1047,1041,1036,1031,1026,1022,1017,1014,1010,1003,1001,995,995,991,990,988,984,980,979,977,975,973,972,972,968,969,965,968,967,967,966,967,966,968,968,970,970,972,970,974,973,978,977,981,981,986,988,990,994,997])
top=np.interp(np.arange(Ws),xs,ys)
reg=(xx>=1185)&(xx<=2330)&(yy<1050+200)
m[reg & (yy < top[xx]-2)]=0
# left fence slat at back-left corner
p=np.array([[1112,1062],[1178,1072],[1182,1132],[1122,1138]],np.int32)
pm=np.zeros_like(m); cv2.fillPoly(pm,[p],1)
m[(pm>0)&(~blue)&(~wood)]=0
# right corner fence bit
p=np.array([[2262,985],[2312,985],[2312,1012],[2262,1012]],np.int32)
pm=np.zeros_like(m); cv2.fillPoly(pm,[p],1)
m[(pm>0)&(~blue)&(~wood)]=0
# 2 under front beam: remove gray fence bits below beam, keep wood
bx=np.array([590,620,680,710,740,770,860,890,920,950,980,1010,1040,1070,1100,1130,1160,1190,1220,1250,1280,1310,1340,1430,1460,1490,1520,1550,1580,1610,1640,1670,1700,1730,1760,1790,1820,1850,1880,2000,2030,2060,2090,2180,2210])
by=np.array([1484,1499,1483,1474,1467,1459,1439,1434,1432,1428,1421,1420,1414,1411,1409,1403,1402,1399,1399,1394,1393,1393,1394,1391,1392,1393,1394,1396,1396,1399,1401,1403,1405,1408,1410,1413,1416,1420,1425,1442,1447,1451,1455,1475,1471])
# skip posts: do per segment later; use color: fence gray below beam
bot=np.interp(np.arange(Ws),bx,by)
reg=(xx>=560)&(xx<=2240)&(yy>bot[xx]+1)&(yy<1560)
m[reg & (~wood) & (~blue)]=0
np.save('clean1.npy',m)
vis=s.copy(); vis[m==0]=(0.3*vis[m==0]+0.7*np.array([255,0,255])).astype(np.uint8)
cv2.imwrite('c1.png',cv2.resize(vis[900:2960,350:2500],None,fx=0.6,fy=0.6))
cv2.imwrite('c1_beam.png',vis[1340:1560,500:2320])
cv2.imwrite('c1_top.png',vis[920:1160,1050:2360])
