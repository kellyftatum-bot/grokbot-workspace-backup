import cv2,numpy as np
B=60/128; cap=cv2.VideoCapture('chicken-dance-video.mp4'); prev=None; m=[]; ts=[]
n=0
while True:
    ok,f=cap.read()
    if not ok: break
    g=cv2.cvtColor(cv2.resize(f,(180,320)),cv2.COLOR_BGR2GRAY)
    if prev is not None:
        fl=cv2.calcOpticalFlowFarneback(prev,g,None,0.5,3,15,3,5,1.2,0)
        m.append(np.linalg.norm(fl,axis=2).mean()); ts.append((n-0.5)/30)
    prev=g; n+=1
m=np.array(m); ts=np.array(ts); ph=(ts%B)/B
for name,(a,b) in {'dropA':(0,15),'brk':(15,22.5),'build':(22.5,30),'dropB':(30,45)}.items():
    sel=(ts>=a)&(ts<b); h=[m[sel&(ph>=i/8)&(ph<(i+1)/8)].mean() for i in range(8)]
    print(name,'motion by beat-phase eighths:',' '.join('%.2f'%x for x in h))
