import sys, json, re
sys.path.insert(0,'/workspace/tiktok/work_v2')
import make_assets as M
M.CAP_Y=1400
from PIL import Image, ImageDraw, ImageFont
A='/workspace/tiktok/seaturtle/assets'; M.A=A
GAP_AT, GAP = 9.6, 0.6   # inserted silence before line 3
W=json.load(open('words.json'))
starts={'I':0.35,'By':2.89,'it':4.80,'This':6.52,"It's":7.82,'If':9.87,'pick':11.65,"That's":12.46}
words=[]; prev=None
for i,(s,e,w) in enumerate(W):
    FIRST={0:0.35,9:2.89,18:4.80,20:6.52,23:7.82,30:9.87,38:11.65,41:12.46}
    if i in FIRST: s=FIRST[i]
    if prev is not None: s=max(s,prev)
    s=float(s); e=float(max(e,s+0.08)); prev=e
    line = 0 if s<6 else (1 if s<GAP_AT else 2)
    if s>=GAP_AT: s+=GAP; e+=GAP
    words.append(dict(w=w,s=s,e=e,cue=line))
for x in words: print(round(x['s'],2),round(x['e'],2),x['w'])
ch=M.chunk(words,None)
if ' '.join(x['w'] for x in ch[-2])=="That's the whole": ch=ch[:-2]+[ch[-2]+ch[-1]]
ev=[]
for i,c in enumerate(ch):
    s,e=c[0]['s'],c[-1]['e']
    if i+1<len(ch):
        nxt=ch[i+1][0]['s']
        same_line = ch[i+1][0]['cue']==c[-1]['cue']
        if nxt-e<(1.0 if same_line else 0.40): e=nxt   # hold captions through in-line pauses (no blank gaps mid-line)
    if c[0]['w']=='This' and abs(s-6.52)<0.01: s=6.36   # line 2 caption appears right at the cut to the bag shot
    e=max(e,s+0.22)
    if i+1<len(ch): e=min(e,ch[i+1][0]['s'])
    ws=[x['w'] for x in c]; HL={'clean.',"wasn't.",'food.','lie','piece','up.','job.'}; k=next((j for j,w in enumerate(ws) if w in HL),None) if len(ws)>=2 else None
    def hl(w):
        m=re.match(r'^(\W*)(.*?)(\W*)$',w); return '%s{\\c%s}%s{\\c&H00FFFFFF&}%s'%(M.esc(m.group(1)),M.YELLOW,M.esc(m.group(2)),M.esc(m.group(3)))
    txt=' '.join(hl(w) if j==k else M.esc(w) for j,w in enumerate(ws))
    width=M.tw(' '.join(ws)); sc=100 if width<=M.MAX_W else int(100*M.MAX_W/width)
    pop='\\fscx%d\\fscy%d\\t(0,80,\\fscx%d\\fscy%d)'%(sc*1.1,110,sc,100)
    ev.append(f'Dialogue: 0,{M.ts(s)},{M.ts(e)},Cap,,0,0,0,,{{\\an5\\pos({M.CAP_X},{M.CAP_Y}){pop}}}{txt}')
    print(M.ts(s),M.ts(e),' '.join(ws))
hdr=open('/workspace/tiktok/work_v2/assets/video2_bees.ass').read().split('[Events]')[0]
hdr=hdr.replace('Style: Cap,Poppins Black,147,', f'Style: Cap,Poppins Black,{M.CAP_SIZE},')
open(f'{A}/seaturtle.ass','w').write(hdr+'[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'+'\n'.join(ev)+'\n')
print(M.make_hook('seaturtle',["Born on a", "clean beach"],'🐢',(0,105,160,255)))
# real-footage label + credit
PF=M.PF
def label(path,text,size,box=None,pad=(22,10)):
    f=ImageFont.truetype(PF,size); w=int(f.getlength(text)); top=f.getbbox('Hg')[1]; bot=f.getbbox('Hgjy')[3]
    im=Image.new('RGBA',(w+2*pad[0]+8,bot-top+2*pad[1]+8),(0,0,0,0)); d=ImageDraw.Draw(im)
    if box: d.rounded_rectangle((0,0,im.width-8,im.height-8),radius=14,fill=box)
    d.text((pad[0],pad[1]-top),text,font=f,fill=(255,255,255,255),stroke_width=0 if box else 3,stroke_fill=(0,0,0,220))
    im.save(path); print(path,im.size)
label(f'{A}/real_label.png','REAL FOOTAGE',66,box=(214,40,40,235))
f2='/usr/share/fonts/truetype/sand-box/google/Poppins/Poppins-SemiBold.ttf'
PF=f2
label(f'{A}/credit.png','Footage: Fukuoka et al. 2016, Sci. Rep. (CC BY 4.0)',30)
