import cv2,sys
d=cv2.data.haarcascades
cs=[cv2.CascadeClassifier(d+f) for f in("haarcascade_frontalface_default.xml","haarcascade_profileface.xml","haarcascade_frontalface_alt2.xml")]
for p in sys.argv[1:]:
    v=cv2.VideoCapture(p);i=0;hits=[]
    while True:
        ok,f=v.read()
        if not ok:break
        g=cv2.equalizeHist(cv2.cvtColor(cv2.resize(f,None,fx=.5,fy=.5),cv2.COLOR_BGR2GRAY))
        for c in cs:
            r=c.detectMultiScale(g,1.1,8,minSize=(40,40))
            if len(r):hits.append((i,[tuple(x) for x in r]));break
        i+=1
    print(p,"frames",i,"hits",len(hits),hits[:5])
