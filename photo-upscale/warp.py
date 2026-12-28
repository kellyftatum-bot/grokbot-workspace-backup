import cv2, numpy as np
img=cv2.imread('screen_upright.png')
top=np.polyfit([100,500,900,1300,1700,2100,2500],[567,561,559,556,554,551,548],1)   # y=f(x)
bot=np.polyfit([100,500,900,1300,1700,2100,2500],[2743,2742,2740,2738,2737,2737,2737],1)
rgt=np.polyfit([600,900,1200,1500,1800,2100,2400],[2950,2937,2924,2909,2895,2881,2867],1)  # x=f(y)
ys=np.arange(1920,2701,60); xs=[5,7,12,15,19,23,27,31,35,38,42,46,50,53]
lft=np.polyfit(ys[:len(xs)],xs,1)
def inter(h,v):
    # y=h0 x+h1 ; x=v0 y+v1
    y=(h[0]*v[1]+h[1])/(1-h[0]*v[0]); x=v[0]*y+v[1]; return (x,y)
TL,TR,BR,BL=inter(top,lft),inter(top,rgt),inter(bot,rgt),inter(bot,lft)
print(TL,TR,BR,BL)
import sys
H=float(sys.argv[1]) if len(sys.argv)>1 else 2180
W=2950
src=np.float32([TL,TR,BR,BL]); dst=np.float32([[0,0],[W,0],[W,H],[0,H]])
M=cv2.getPerspectiveTransform(src,dst)
out=cv2.warpPerspective(img,M,(W,int(H)),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REPLICATE)
cv2.imwrite('warped.png',out); cv2.imwrite('warped_small.png',cv2.resize(out,(W//3,int(H)//3),interpolation=cv2.INTER_AREA))
np.save('M.npy',M)
