import cv2,numpy as np
V='/home/box/agent-data/agents/debb314d-ebee-4f14-8957-ca54a94658d6/attachments/78a8dfe836972993ff4b40ed2aac8e51aed1b09764be0acbc5a5e8db8141d490.mp4'
cap=cv2.VideoCapture(V); prev=None; loc=[];glob=[];bright=[]
while True:
    ok,f=cap.read()
    if not ok: break
    g=cv2.cvtColor(cv2.resize(f,(180,320)),cv2.COLOR_BGR2GRAY); bright.append(g.mean())
    if prev is not None:
        fl=cv2.calcOpticalFlowFarneback(prev,g,None,0.5,3,15,3,5,1.2,0)
        med=np.median(fl.reshape(-1,2),0); r=fl-med
        m=np.linalg.norm(r,axis=2); loc.append(np.percentile(m,98)); glob.append(np.linalg.norm(med))
    else: loc.append(0);glob.append(0)
    prev=g
np.savez('dv/motion.npz',loc=np.array(loc),glob=np.array(glob),bright=np.array(bright))
loc=np.array(loc);glob=np.array(glob)
for s in range(0,len(loc),15): print('%5.1f loc %.2f glob %.2f br %.0f'%(s/29.97,loc[s:s+15].mean(),glob[s:s+15].mean(),np.mean(bright[s:s+15])))
