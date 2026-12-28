import subprocess,numpy as np,sys
n=sys.argv[1]
raw=subprocess.run(f'ffmpeg -v error -i /workspace/tiktok/videos/{n}_final.mp4 -vf scale=108:192,format=gray -f rawvideo -',shell=True,capture_output=True).stdout
A=np.frombuffer(raw,np.uint8).reshape(-1,192,108).astype(np.int16); d=np.abs(np.diff(A,axis=0)).mean(axis=(1,2))
z=np.where(d<0.05)[0]
print(n,'frames',len(A),'identical-consecutive-frame pairs:',len(z), 'at s:', [round((i+1)/25,2) for i in z][:20])
