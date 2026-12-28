import cv2, numpy as np
c=np.load('comp_small.npy'); H,W=c.shape
# 1) ring seam inpaint
cx,cy,r=1474.5/3,1093.1/3,1090.3/3
yy,xx=np.mgrid[0:H,0:W]; rr=np.hypot(xx-cx,yy-cy)
u8=np.clip(c,0,255).astype(np.uint8)
ring=((rr>r-2.5)&(rr<r+5.5)).astype(np.uint8)
# 2) cursor mask
x0,x1,y0,y1=684,740,414,470
box=c[y0:y1,x0:x1]
med=cv2.medianBlur(np.clip(c,0,255).astype(np.uint8),21).astype(np.float32)[y0:y1,x0:x1]
m=(np.abs(box-med)>14).astype(np.uint8)
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)); m=cv2.dilate(m,np.ones((9,9),np.uint8))
cm=np.zeros((H,W),np.uint8); cm[y0:y1,x0:x1]=m
print('cursor px',cm.sum())
cv2.imwrite('cursor_mask.png',cm*255)
# ring: inpaint (thin)
out=cv2.inpaint(u8,ring,3,cv2.INPAINT_TELEA).astype(np.float32)
# blend float for ring only
res=np.where(ring>0,out,c)
# cursor: patch copy from above (vertical hair flow) with feathered blend
best=None
for dy in list(range(-100,-50,2))+list(range(52,100,2)):
    for dx in range(-14,15,2):
        src=res[y0+dy:y1+dy,x0+dx:x1+dx]
        # compare on border ring around mask
        ringm=(cv2.dilate(m,np.ones((9,9),np.uint8))-m).astype(bool)
        e=np.mean((src[ringm]-res[y0:y1,x0:x1][ringm])**2)
        if best is None or e<best[0]: best=(e,dy,dx)
print('best patch',best)
e,dy,dx=best
src=res[y0+dy:y1+dy,x0+dx:x1+dx].copy()
ringm=(cv2.dilate(m,np.ones((9,9),np.uint8))-m).astype(bool)
src+= res[y0:y1,x0:x1][ringm].mean()-src[ringm].mean()
a=cv2.GaussianBlur(cv2.dilate(m,np.ones((3,3),np.uint8)).astype(np.float32),(0,0),2.0); a=np.clip(a*1.3,0,1)
res[y0:y1,x0:x1]=a*src+(1-a)*res[y0:y1,x0:x1]
np.save('fixed_small.npy',res.astype(np.float32))
cv2.imwrite('fixed_small.png',np.clip(res,0,255).astype(np.uint8))
z=np.clip(res[380:500,640:780],0,255).astype(np.uint8); cv2.imwrite('cur_fixed_zoom.png',cv2.resize(z,(560,480),interpolation=cv2.INTER_CUBIC))
