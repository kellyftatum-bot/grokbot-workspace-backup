import os
os.environ['OMP_NUM_THREADS']='2'
from rapidocr_onnxruntime import RapidOCR
from PIL import Image
from pathlib import Path
import json
p=Path('/workspace/bills/att-dispute-2026-11-06'); engine=RapidOCR(intra_op_num_threads=2,inter_op_num_threads=2)
all=[]
for i,f in enumerate(sorted((p/'ocr-frames').glob('frame-*.png'))):
 im=Image.open(f); im.crop((960,0,1920,1032)).save(p/'ocr-frames'/'temp.png')
 result,_=engine(str(p/'ocr-frames'/'temp.png'))
 rows=[{'box_crop':r[0],'text':r[1],'confidence':r[2]} for r in (result or [])]
 item={'frame':f.name,'approx_offset_seconds':i*2+1,'crop_original_xyxy':[960,0,1920,1032],'rows':rows}; all.append(item)
 (p/'ocr-raw.json').write_text(json.dumps(all,indent=2))
 with (p/'ocr-raw.txt').open('a') as out:
  out.write('\nFRAME '+f.name+' APPROX '+str(i*2+1)+'s\n'+'\n'.join(r['text'] for r in rows)+'\n')
 print(f.name,flush=True)
(p/'ocr-frames'/'temp.png').unlink()
