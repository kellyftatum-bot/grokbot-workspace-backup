import cv2,numpy as np,os
from rembg import remove,new_session
from PIL import Image
im=Image.open('enhanced.jpg').convert('RGB')
if not os.path.exists('m_bf.png'):
    s=new_session('birefnet-portrait')
    a=np.array(remove(im,session=s,only_mask=True));cv2.imwrite('m_bf.png',a)
