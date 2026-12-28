import numpy as np, soundfile as sf, noisereduce as nr
from scipy.signal import butter, sosfiltfilt, iirnotch, filtfilt
y,sr=sf.read('orig.wav')
sos=butter(4,170,'highpass',fs=sr,output='sos')
out=[]
for c in range(y.shape[1]):
    x=sosfiltfilt(sos,y[:,c])
    for f0 in (236.5,397.5):
        b,a=iirnotch(f0,30,fs=sr); x=filtfilt(b,a,x)
    noise=x[int(11.7*sr):int(12.8*sr)]
    x=nr.reduce_noise(y=x,sr=sr,y_noise=noise,stationary=True,prop_decrease=0.9,n_std_thresh_stationary=1.5,n_fft=2048,freq_mask_smooth_hz=300,time_mask_smooth_ms=50)
    out.append(x)
x=np.stack(out,1)
x*=10**(-1/20)/np.abs(x).max()
sf.write('clean.wav',x,sr,subtype='PCM_24')
