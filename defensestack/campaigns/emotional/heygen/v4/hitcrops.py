import cv2,sys,numpy as np
d=cv2.data.haarcascades
cs=[cv2.CascadeClassifier(d+f) for f in("haarcascade_frontalface_default.xml","haarcascade_profileface.xml","haarcascade_frontalface_alt2.xml")]
tiles=[]
for p in sys.argv[2:]:
    v=cv2.VideoCapture(p);i=0;n=0
    while True:
        ok,f=v.read()
        if not ok:break
        s=cv2.resize(f,None,fx=.5,fy=.5);g=cv2.equalizeHist(cv2.cvtColor(s,cv2.COLOR_BGR2GRAY))
        for c in cs:
            r=c.detectMultiScale(g,1.1,8,minSize=(40,40))
            if len(r):
                if i%4==0 and n<6:
                    x,y,w,h=r[0];m=w//2;cr=s[max(0,y-m):y+h+m,max(0,x-m):x+w+m];tiles.append(cv2.resize(cr,(200,200)));n+=1
                break
        i+=1
rows=[np.hstack(tiles[k:k+8]+[np.zeros((200,200,3),np.uint8)]*(8-len(tiles[k:k+8]))) for k in range(0,len(tiles),8)]
cv2.imwrite(sys.argv[1],np.vstack(rows));print(len(tiles))
