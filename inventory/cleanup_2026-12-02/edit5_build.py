from edit5 import *
import json,collections
SID={'All Inventory':910000001,'All Attachments':910000002,'Dropdown Lists':910000006,'Sandy Equipment':910000011,'Springville Equipment':910000012,'St. George Equipment':910000013,'Sandy Loose Attachments':910000021,'Springville Loose Attachments':910000022,'St. George Loose Attachments':910000023}
SAL={'CHRIS':'Chris','CORY':'Cory','DAVE':'David','Dave':'David','DAVID':'David','KADEN':'Kaden','KENNY':'Kenny','RANDY':'Randy','randy':'Randy','DO NOT SELL':'','parts missing':'','STG':''}
LOC={'Assembley':'Assembly','Yd':'Yard','yard':'Yard','repair':'Repair area','repair area':'Repair area','CANOPY':'Canopy','canopy':'Canopy','crate':'Crate','dock':'Dock','Done line':'Done Line','Front lot':'Front Lot','front Lot':'Front Lot','front lot':'Front Lot','i8':'I8','lobby':'Lobby','SHOWROOM':'Showroom','Vidmar/parts':'Vidmar/Parts','vidmar/parts':'Vidmar/Parts'}
MOD={'BX23s':'BX23S','SVL65-2sHCC':'SVL65-2SHCC'}
MAPS={'loc':LOC,'mod':MOD,'sal':SAL}
dl=wb['Dropdown Lists']
def col(j): return [dl.cell(i,j).value for i in range(2,1001) if dl.cell(i,j).value not in (None,'')]
def remap(vals,m):
    out=[];seen=set()
    for v in vals:
        n=m.get(v,v)
        if n and n not in seen: seen.add(n);out.append(n)
    return sorted(out,key=lambda s:(s.lower(),s))
new={2:remap(col(2),LOC),3:remap(col(3),MOD),5:remap(col(5),SAL)}
for j,v in new.items(): print(dl.cell(1,j).value,len(col(j)),'->',len(v))
print(new[5])
req=[]
for j,v in new.items():
    req.append({"updateCells":{"range":{"sheetId":SID['Dropdown Lists'],"startRowIndex":1,"endRowIndex":1000,"startColumnIndex":j-1,"endColumnIndex":j},"fields":"userEnteredValue"}})
    req.append({"pasteData":{"coordinate":{"sheetId":SID['Dropdown Lists'],"rowIndex":1,"columnIndex":j-1},"data":"\n".join(v),"type":"PASTE_VALUES","delimiter":"\t"}})
counts=collections.Counter(); cleared=[]
for t,c in TABS.items():
    ws=wb[t]
    for k,m in MAPS.items():
        if k not in c: continue
        present=collections.Counter(ws.cell(r,c[k]).value for r in range(2,ws.max_row+1))
        for old,nw in m.items():
            if present[old]:
                counts[(t,k)]+=present[old]
                req.append({"findReplace":{"find":old,"replacement":nw,"matchCase":True,"matchEntireCell":True,"searchByRegex":False,"includeFormulas":False,
                  "range":{"sheetId":SID[t],"startRowIndex":1,"endRowIndex":ws.max_row,"startColumnIndex":c[k]-1,"endColumnIndex":c[k]}}})
json.dump(req,open('out/edit5_requests.json','w'))
json.dump({'new':new},open('out/edit5_lists.json','w'))
print(len(req))
for (t,k),n in sorted(counts.items()): print(t,k,n)
