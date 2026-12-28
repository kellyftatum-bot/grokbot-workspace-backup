# Hand-authored SVG illustrations (original). ol = outline colour.
ESP="#2A1F1A"; RED="#B3362B"; GRN="#2E5E3E"; MUS="#C98F2A"; CRM="#F4EBD8"
def dachshund(ol=ESP, sw=16):
    tan="#C98F2A"; tan_d="#A06A1C"; belly="#E2B862"
    S=f'stroke="{ol}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round"'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 800">
<!-- far legs (darker) -->
<path d="M612 520 C 600 580, 585 625, 560 660 C 545 680, 560 700, 590 700 L 625 700 C 645 700, 648 682, 635 672 C 650 630, 668 580, 680 525 Z" fill="{tan_d}" {S}/>
<path d="M1150 520 C 1150 580, 1160 625, 1180 660 C 1190 680, 1178 700, 1150 700 L 1118 700 C 1098 700, 1095 682, 1110 672 C 1098 630, 1090 580, 1090 525 Z" fill="{tan_d}" {S}/>
<!-- near legs -->
<path d="M468 520 C 470 585, 462 630, 448 662 C 438 684, 455 702, 488 702 L 528 702 C 552 702, 556 682, 538 672 C 536 625, 540 580, 548 528 Z" fill="{tan}" {S}/>
<path d="M1222 512 C 1232 580, 1252 625, 1278 660 C 1292 682, 1276 702, 1245 702 L 1205 702 C 1182 702, 1178 684, 1194 674 C 1176 630, 1160 585, 1150 530 Z" fill="{tan}" {S}/>
<!-- tail -->
<path d="M1262 418 C 1320 395, 1370 350, 1400 285 C 1410 265, 1435 272, 1428 296 C 1400 370, 1340 425, 1275 462 Z" fill="{tan}" {S}/>
<g transform="translate(10 0) translate(280 240) scale(1.2) translate(-280 -240)">
<!-- head + neck -->
<path d="M482 412 C 462 352, 440 310, 428 268 C 414 190, 350 152, 285 162 C 245 170, 218 192, 200 212 C 160 218, 118 222, 100 242 C 86 262, 96 288, 124 296 C 180 310, 248 314, 296 330 C 338 346, 378 392, 430 478 Z" fill="{tan}" {S}/>
<!-- collar -->
<path d="M425 296 C 440 318, 458 336, 470 352 L 392 420 C 378 398, 360 380, 345 362 Z" fill="{RED}" {S}/>

<!-- ear -->
<path d="M318 196 C 384 184, 414 236, 410 304 C 406 362, 376 394, 344 386 C 304 374, 296 306, 300 254 C 302 222, 306 204, 318 196 Z" fill="{tan_d}" {S}/>
<!-- face details -->
<ellipse cx="104" cy="250" rx="30" ry="23" fill="{ESP}"/>
<ellipse cx="96" cy="243" rx="8" ry="5" fill="{CRM}"/>
<circle cx="258" cy="222" r="15" fill="{ESP}"/>
<circle cx="253" cy="216" r="5" fill="{CRM}"/>
<path d="M150 296 C 172 306, 200 306, 222 298" fill="none" stroke="{ESP}" stroke-width="10" stroke-linecap="round"/>
<path d="M236 198 C 250 188, 268 188, 282 196" fill="none" stroke="{ESP}" stroke-width="8" stroke-linecap="round"/>
</g>
<!-- body -->
<path d="M470 388 C 560 352, 1080 352, 1190 366 C 1290 378, 1318 470, 1286 528 C 1258 575, 1160 578, 1060 572 L 660 576 C 575 596, 480 612, 444 552 C 414 500, 420 420, 470 388 Z" fill="{tan}" {S}/>
<path d="M520 548 C 640 560, 900 556, 1080 548 C 1150 545, 1200 535, 1230 515 C 1200 552, 1140 560, 1060 562 L 660 566 C 590 568, 545 562, 520 548 Z" fill="{belly}"/>
<circle cx="{496}" cy="{352}" r="24" fill="{MUS}" {S}/>
<!-- leash -->
<path d="M496 352 C 720 330, 1000 220, 1230 120" fill="none" stroke="{ol}" stroke-width="{18+2*sw}" stroke-linecap="round"/>
<path d="M496 352 C 720 330, 1000 220, 1230 120" fill="none" stroke="{RED}" stroke-width="18" stroke-linecap="round"/>
<ellipse cx="1300" cy="95" rx="85" ry="48" transform="rotate(-20 1300 95)" fill="none" stroke="{ol}" stroke-width="{20+2*sw}"/>
<ellipse cx="1300" cy="95" rx="85" ry="48" transform="rotate(-20 1300 95)" fill="none" stroke="{RED}" stroke-width="20"/>
<!-- paw toe lines -->
<path d="M492 702 L 494 686 M 512 702 L 514 686 M1222 702 L 1220 686 M 1242 702 L 1240 686" stroke="{ESP}" stroke-width="7" stroke-linecap="round"/>
</svg>'''
def render(svg,width):
    import resvg_py, io
    from PIL import Image
    return Image.open(io.BytesIO(bytes(resvg_py.svg_to_bytes(svg_string=svg,width=width)))).convert("RGBA")

def starter(ol=ESP, sw=16):
    glass="#DCE7E3"; dough="#F2E4C4"; bub="#B89564"; wood="#C98F2A"; wood_d="#9C6A1F"
    S=f'stroke="{ol}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round"'
    import random
    rnd=random.Random(7)
    bubbles=[]
    # bubbles in jar body (x 250-750, y 560-1060)
    pts=[(300,600,22),(380,650,14),(470,610,30),(560,665,18),(650,620,24),(700,700,12),(330,730,28),(430,760,16),(520,740,36),(620,780,20),(700,820,26),
         (300,860,16),(380,900,32),(480,870,14),(560,920,26),(660,900,16),(720,960,18),(320,990,22),(440,1010,18),(540,1000,28),(640,1030,14),(260,780,12),(600,860,10),(460,950,10)]
    for x,y,r in pts:
        bubbles.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{CRM}" stroke="{bub}" stroke-width="7"/>')
    top=[(420,190,16),(500,165,22),(585,195,14),(460,240,12),(560,250,18),(640,235,10),(380,250,10)]
    tb=[f'<circle cx="{x}" cy="{y}" r="{r}" fill="{CRM}" stroke="{bub}" stroke-width="7"/>' for x,y,r in top]
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1200">
<!-- jar body -->
<path d="M335 300 L 335 340 C 335 370, 230 380, 225 450 L 225 1030 C 225 1080, 260 1110, 310 1110 L 690 1110 C 740 1110, 775 1080, 775 1030 L 775 450 C 770 380, 665 370, 665 340 L 665 300 Z" fill="{glass}" {S}/>
<!-- starter inside, bubbly top surface at ~520 -->
<path d="M245 540 C 280 505, 320 530, 360 512 C 400 494, 440 528, 480 508 C 520 488, 560 522, 600 504 C 640 488, 690 520, 755 506 L 755 1030 C 755 1068, 730 1090, 690 1090 L 310 1090 C 270 1090, 245 1068, 245 1030 Z" fill="{dough}" stroke="{bub}" stroke-width="8" stroke-linejoin="round"/>
{''.join(bubbles)}
<!-- glass highlight -->
<rect x="270" y="470" width="34" height="520" rx="17" fill="#FFFFFF" opacity="0.85"/>
<rect x="270" y="1010" width="34" height="34" rx="17" fill="#FFFFFF" opacity="0.85"/>
<!-- rubber band marking the rise -->
<path d="M222 660 C 400 690, 600 690, 778 660 L 778 705 C 600 735, 400 735, 222 705 Z" fill="{RED}" {S}/>
<!-- rim / threads -->
<rect x="318" y="250" width="364" height="70" rx="20" fill="{glass}" {S}/>
<path d="M330 285 L 670 285" stroke="{ol}" stroke-width="8" stroke-linecap="round" opacity="0.5"/>
<g transform="translate(0 -45)">
<!-- starter rising over the top + drip -->
<path d="M300 268 C 280 220, 320 180, 360 186 C 370 140, 430 118, 470 140 C 500 100, 570 100, 595 140 C 640 120, 700 150, 690 200 C 730 215, 720 270, 690 276 C 700 300, 700 340, 680 352 C 660 362, 650 340, 652 318 C 600 300, 400 300, 330 300 C 300 300, 292 285, 300 268 Z" fill="{dough}" {S}/>
{''.join(tb)}
</g>
<!-- spoon in front, leaning -->
<g transform="rotate(-20 842 1010)">
<rect x="820" y="470" width="44" height="470" rx="22" fill="{wood}" {S}/>
<ellipse cx="842" cy="1010" rx="72" ry="108" fill="{wood}" {S}/>
<ellipse cx="842" cy="1018" rx="42" ry="68" fill="{wood_d}"/>
</g>
</svg>'''


def santa(ol=ESP, sw=16):
    skin="#F2C29C"; rose="#E58C7E"; nose="#D9675A"; mouth="#6E1E17"; tongue="#D9675A"
    S=f'stroke="{ol}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round"'
    def cloud(circles,fill):
        a="".join(f'<circle cx="{x}" cy="{y}" r="{r+sw}" fill="{ol}"/>' for x,y,r in circles)
        b="".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/>' for x,y,r in circles)
        return a+b
    beard=[(500,640,125),(395,600,62),(605,600,62),(360,670,75),(640,670,75),(395,745,80),(605,745,80),(455,800,82),(545,800,82),(500,730,115)]
    brim=[(330,335,52),(400,322,55),(470,316,56),(540,316,56),(610,322,55),(675,335,52)]
    cuff=[(205,600,45),(255,612,45),(160,605,40)]
    pom=[(780,385,62)]
    brows=[(420,408,20),(448,402,18),(552,402,18),(580,408,20)]
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
<!-- body / shoulders -->
<path d="M200 930 C 190 830, 250 760, 360 735 L 640 735 C 750 760, 810 830, 800 930 C 700 990, 300 990, 200 930 Z" fill="{RED}" {S}/>
<rect x="250" y="960" width="500" height="30" fill="none"/>
<!-- waving arm -->
<path d="M300 790 C 250 760, 210 700, 200 620 L 250 612 C 262 680, 300 725, 350 750 Z" fill="{RED}" {S}/>
<path d="M150 560 C 130 520, 130 470, 150 440 C 160 425, 178 432, 178 450 L 182 488 L 188 420 C 190 400, 214 398, 216 420 L 218 480 L 230 412 C 234 392, 260 394, 258 416 L 252 486 L 268 438 C 274 420, 298 426, 292 446 L 270 540 C 290 520, 312 520, 312 540 C 300 570, 280 590, 250 600 C 210 610, 170 595, 150 560 Z" fill="{GRN}" {S}/>
{cloud(cuff,CRM)}
<!-- face -->
<circle cx="500" cy="450" r="165" fill="{skin}" {S}/>
<circle cx="392" cy="500" r="36" fill="{rose}"/><circle cx="608" cy="500" r="36" fill="{rose}"/>
<!-- beard -->
{cloud(beard,CRM)}
<!-- mouth -->
<path d="M440 590 C 450 660, 550 660, 560 590 Z" fill="{mouth}" {S}/>
<path d="M462 632 C 480 608, 520 608, 538 632 C 525 648, 475 648, 462 632 Z" fill="{tongue}"/>
<!-- mustache -->
<path d="M500 545 C 470 520, 410 525, 380 560 C 365 580, 380 600, 405 590 C 440 580, 470 590, 500 570 Z" fill="{CRM}" {S}/>
<path d="M500 545 C 530 520, 590 525, 620 560 C 635 580, 620 600, 595 590 C 560 580, 530 590, 500 570 Z" fill="{CRM}" {S}/>
<!-- nose -->
<circle cx="500" cy="510" r="40" fill="{nose}" {S}/>
<circle cx="487" cy="497" r="10" fill="{CRM}"/>
<!-- laughing eyes -->
<path d="M405 445 C 420 420, 450 420, 465 445" fill="none" stroke="{ESP}" stroke-width="14" stroke-linecap="round"/>
<path d="M535 445 C 550 420, 580 420, 595 445" fill="none" stroke="{ESP}" stroke-width="14" stroke-linecap="round"/>
<!-- hat -->
<path d="M320 330 C 330 200, 470 120, 610 140 C 730 160, 800 260, 785 380 C 760 370, 720 345, 680 335 Z" fill="{RED}" {S}/>
{cloud(brim,CRM)}
{cloud(pom,CRM)}
</svg>"""

if __name__=="__main__":
    import sys
    from PIL import Image
    name=sys.argv[1]; fn=globals()[name]
    for tag,ol,bg in (("dark",ESP,(239,228,205)),("light",CRM,(28,28,28))):
        im=render(fn(ol),1400); c=Image.new("RGBA",im.size,bg+(255,)); c.alpha_composite(im); c.save(f"/tmp/{name}_{tag}.png")
