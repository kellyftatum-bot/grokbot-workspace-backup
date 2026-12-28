import geopandas as g, pandas as pd, contextily as cx, matplotlib.pyplot as plt
from shapely.geometry import Polygon, LineString, box
from shapely.ops import unary_union
from matplotlib.patches import Patch
from matplotlib.lines import Line2D
c=g.read_file('c.zip');c=c[c.STATEFP=='49'].to_crs(4326)
p=g.read_file('p.zip').to_crs(4326)
r=g.read_file('r.zip');rw=r[r.FULLNAME.fillna('').str.contains('Redwood Rd')].to_crs(4326)
C=lambda *n: unary_union(c[c.NAME.isin(n)].geometry)
P=lambda n: p[p.NAME==n].geometry.iloc[0]
pts=sorted({pt for geom in rw.geometry for pt in geom.coords},key=lambda t:t[1])
pts=[q for q in pts if q[1]<40.83]
LAT114=40.5395  # ~11400 South
line=[(pts[-1][0],41.1)]+pts[::-1]
east=Polygon(line+[(pts[0][0],40.0),(-110.5,40.0),(-110.5,41.1)])
slc=C('Salt Lake'); north=slc.intersection(box(-113,LAT114,-110,41.2)); south=slc.difference(box(-113,LAT114,-110,41.2))
uc=C('Utah'); lin=P('Lindon'); ytop=lin.bounds[3]-0.005
ucn=uc.intersection(box(-113,ytop,-110,41)).union(P('Saratoga Springs')).union(P('Eagle Mountain'))
T={'Randy Adams':(C('Davis','Weber','Morgan','Box Elder','Cache','Rich'),'#8fb8de','North Salt Lake & north\n(Davis, Weber, Morgan,\nBox Elder, Cache, Rich)'),
'Jordan Mcanarney':(north.intersection(east).union(C('Summit')),'#f2b880','Redwood Rd east (Salt Lake Co.)\n+ Summit County'),
'Kenny Owens':(north.difference(east).union(C('Tooele')),'#a8d5a2','Redwood Rd west (Salt Lake Co.)\n+ Tooele County'),
'David Anderson':(south.union(ucn),'#c9b3e0','Draper/Bluffdale/Herriman/Riverton\nto Pleasant Grove (north Utah Co.)'),
'Kaden Valerio':(uc.difference(ucn).union(C('Juab','Sanpete','Millard','Sevier','Beaver')),'#f4a6a6','Lindon to Beaver (rest of Utah Co.,\nJuab, Sanpete, Millard, Sevier, Beaver)')}
G=g.GeoDataFrame({'n':list(T),'col':[v[1] for v in T.values()]},geometry=[v[0] for v in T.values()],crs=4326).to_crs(3857)
cs=c.to_crs(3857); rwm=g.GeoSeries([LineString(pts)],crs=4326).to_crs(3857)
stores=g.GeoDataFrame({'n':['Sandy (main)','Springville','St. George']},geometry=g.points_from_xy([-111.8910,-111.6108,-113.5684],[40.5649,40.1652,37.0965]),crs=4326).to_crs(3857)
cities=['Logan','Ogden','Layton','Salt Lake City','West Valley City','Park City','Tooele','Draper','Lehi','Nephi','Manti','Richfield','Fillmore','Beaver','Brigham City','Herriman','Sandy']
def draw(ax,ext,lab,fs):
    ax.set_xlim(ext[0],ext[2]);ax.set_ylim(ext[1],ext[3])
    G.plot(ax=ax,color=G.col,alpha=.55,edgecolor='white',lw=1.2)
    cs.boundary.plot(ax=ax,color='#888',lw=.5,ls=':')
    cx.add_basemap(ax,source=cx.providers.Esri.WorldGrayCanvas,zoom='auto',attribution=False)
    rwm.plot(ax=ax,color='#c0392b',lw=2.2,ls='--')
    for n in lab:
        q=p[p.NAME==n].to_crs(3857).geometry.iloc[0].representative_point()
        if ext[0]<q.x<ext[2] and ext[1]<q.y<ext[3]:
            ax.plot(q.x,q.y,'o',ms=2.5,color='#333');ax.annotate(n,(q.x,q.y),xytext=(4,3),textcoords='offset points',fontsize=fs,color='#222')
    stores.plot(ax=ax,marker='*',color='#1f3b73',markersize=260,edgecolor='white',zorder=5)
    for _,s in stores.iterrows():
        if ext[0]<s.geometry.x<ext[2] and ext[1]<s.geometry.y<ext[3]:
            ax.annotate(s.n+' store',(s.geometry.x,s.geometry.y),xytext=(7,-12),textcoords='offset points',fontsize=fs+1,weight='bold',color='#1f3b73')
    ax.set_axis_off()
fig=plt.figure(figsize=(17,11))
fig.suptitle('Bonneville Equipment Sales Territories',fontsize=26,weight='bold',color='#1f3b73',y=.97)
a1=fig.add_axes([.01,.03,.36,.88]); ut=cs.total_bounds; draw(a1,ut,[x for x in cities if x not in('West Valley City','Herriman','Sandy','Draper','Layton')],8)
a1.set_title('Utah overview',fontsize=13,color='#444')
sl=g.GeoSeries([box(-112.45,40.0,-111.35,41.0)],crs=4326).to_crs(3857).total_bounds
a2=fig.add_axes([.38,.03,.38,.88]); draw(a2,sl,['Salt Lake City','West Valley City','Sandy','Draper','Herriman','Riverton','South Jordan','West Jordan','Lehi','Pleasant Grove','Lindon','Orem','Provo','Tooele','Park City','North Salt Lake','Bountiful','Eagle Mountain','Saratoga Springs','Magna','Taylorsville','Holladay'],9)
a2.set_title('Wasatch Front detail',fontsize=13,color='#444')
a1.add_patch(plt.Rectangle((sl[0],sl[1]),sl[2]-sl[0],sl[3]-sl[1],fill=False,ec='#1f3b73',lw=1.2))
L=fig.add_axes([.775,.03,.215,.88]);L.set_axis_off()
h=[Patch(fc=v[1],alpha=.75,ec='#999',label=f'{k}\n{v[2]}') for k,v in T.items()]+[Line2D([],[],color='#c0392b',ls='--',lw=2.2,label='Redwood Road\n(Jordan / Kenny split)'),Line2D([],[],marker='*',ls='',color='#1f3b73',ms=16,label='Bonneville Equipment store'),Patch(fc='#eeeeee',ec='#999',label='Unassigned / not listed')]
L.legend(handles=h,loc='upper left',fontsize=9.5,frameon=False,labelspacing=1.4,handlelength=2.2,title='Sales reps',title_fontsize=14)
L.text(0,.08,'Notes / assumptions:\n• Jordan/Kenny split at Redwood Rd runs\n   north of ~11400 S; south of that line\n   (Herriman, Riverton, Bluffdale, Draper)\n   is shown as David — please confirm.\n• North Utah Co. (Lehi–Pleasant Grove, incl.\n   Saratoga Springs & Eagle Mountain) = David;\n   Lindon south = Kaden.\n• Counties not listed are left unassigned.\nSources: US Census TIGER 2023; \nbasemap © Esri',fontsize=8,color='#444',va='bottom',transform=L.transAxes)
fig.savefig('bonneville-sales-territories.png',dpi=200);fig.savefig('bonneville-sales-territories.pdf')
