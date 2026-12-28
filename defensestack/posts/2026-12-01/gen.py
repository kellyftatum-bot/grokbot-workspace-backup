
import sys,re;sys.path.insert(0,'/workspace/defensestack/campaign-2026-11')
src=open('/workspace/defensestack/campaign-2026-11/make_recap.py').read()
src=src.replace("sys.path.insert(0,'.')","")
src=src.replace('CHECKED="Nov 13, 2026 8:01 AM MT"','CHECKED="Dec 1, 2026 (site data as of Nov 30, 2026)"')
src=src.replace('TOTAL="36"','TOTAL="48"').replace('VERIFIED="33 of 36"','VERIFIED="44 of 48"').replace('TOOLS_CATS="17 · 4"','TOOLS_CATS="21 · 5"').replace('NEW_COUNT="2 RECENT"','NEW_COUNT="2 NEW"')
src=re.sub(r'NEW_ITEMS=\[.*?\],\n','NEW_ITEMS=[("Albany County, NY · Axon Justice Premier Plus","Up to $800,765","Oct 1, 2026 to Dec 31, 2034 · County Legislature Resolution 358, Oct 13, 2026"),("Kane County, IL · JusticeText","$43,650/yr","3-year site-wide license, Sep 2026 to Aug 2029 · County Board Resolution 26-476, Oct 13, 2026")],\n',src,flags=re.S)
src=src.replace('"Two weeks of \\"Know What Counties Pay\\", wrapped."','"Every row links to the public record it came from."')
src=src.replace("# Nov 13","# Dec 1")
open('make_recap_dec1.py','w').write(src)

