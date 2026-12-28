import json
V=json.load(open('dv_vals.json'))
key=lambda s:(s.lower(),s)
STATUS=["On Hand","Quoted","Pending - Sales Order","Pending - Docs Sent to Customer","Pending - Waiting on Customer Docs","Pending - Final Signature","Pending - Waiting on Items to Complete Sale","Pending - Waiting on Attachments","Pending - Submitted to KTC","Sold","Sold - Not Delivered","QTY 0 - Not On Hand","Needs Review","Unclear - Date in Status Column","Unclear - See Original Status"]
assert set(V['Status'])<=set(STATUS)
L={"Branch":["Sandy","Springville","St. George"],"Location":sorted(V['Location'],key=key),"Machine Model":sorted(V['Machine Model'],key=key),
   "Model Group":sorted(V['Model Group'],key=key),"Salesman":sorted(V['Salesman'],key=key),"Status":STATUS,
   "Status Group":["On Hand","Pending","Sold","Not On Hand","Review"],"PDI Done":["Yes","No"]}
order=list(L); n=max(len(v) for v in L.values())
with open('out/Dropdown Lists.tsv','w') as f:
    f.write("\t".join(order)+"\n")
    for i in range(n): f.write("\t".join(L[k][i] if i<len(L[k]) else "" for k in order)+"\n")
print({k:len(v) for k,v in L.items()})
LIST_SID=910000006; LCOL={k:chr(65+i) for i,k in enumerate(order)}
STRICT={"Branch","Status","Status Group","PDI Done"}
EQ={"Branch":0,"Location":1,"Machine Model":2,"Status":4,"Status Group":5,"Salesman":7,"PDI Done":13,"Model Group":18}
EQD={"Intake Date":11,"Out Date":12,"Last Inventory Check":15}
LA={"Branch":0,"Location":1,"Status":8,"Status Group":9,"Salesman":10}; LAD={"Last Inventory Check":13}
AI={"Branch":0,"Location":1,"Machine Model":2,"Status":4,"Status Group":5,"Salesman":7,"Model Group":13}; AID={"Intake Date":10,"Out Date":11,"Last Inventory Check":12}
TABS=[(910000011,EQ,EQD,23),(910000012,EQ,EQD,23),(910000013,EQ,EQD,23),(910000021,LA,LAD,20),(910000022,LA,LAD,20),(910000023,LA,LAD,20),(910000001,AI,AID,16)]
CUR={910000011:266,910000012:127,910000013:167,910000021:785,910000022:218,910000023:313,910000001:415}
END=1000
R=[{"addSheet":{"properties":{"sheetId":LIST_SID,"title":"Dropdown Lists","index":5,"gridProperties":{"rowCount":300,"columnCount":8,"frozenRowCount":1}}}},
   {"repeatCell":{"range":{"sheetId":LIST_SID,"startRowIndex":0,"endRowIndex":300,"startColumnIndex":0,"endColumnIndex":8},"cell":{"userEnteredFormat":{"numberFormat":{"type":"TEXT"},"textFormat":{"fontFamily":"Arial","fontSize":10}}},"fields":"userEnteredFormat(numberFormat,textFormat)"}},
   {"pasteData":{"coordinate":{"sheetId":LIST_SID,"rowIndex":0,"columnIndex":0},"data":"$file:/workspace/inventory/cleanup_2026-12-02/out/Dropdown Lists.tsv","type":"PASTE_VALUES","delimiter":"\t"}},
   {"repeatCell":{"range":{"sheetId":LIST_SID,"startRowIndex":0,"endRowIndex":1,"startColumnIndex":0,"endColumnIndex":8},"cell":{"userEnteredFormat":{"backgroundColor":{"red":0.122,"green":0.22,"blue":0.392},"horizontalAlignment":"CENTER","textFormat":{"bold":True,"foregroundColor":{"red":1,"green":1,"blue":1},"fontFamily":"Arial","fontSize":10}}},"fields":"userEnteredFormat(backgroundColor,horizontalAlignment,textFormat)"}},
   {"updateDimensionProperties":{"range":{"sheetId":LIST_SID,"dimension":"COLUMNS","startIndex":0,"endIndex":8},"properties":{"pixelSize":190},"fields":"pixelSize"}}]
for sid,dd,dates,nc in TABS:
    R.append({"appendDimension":{"sheetId":sid,"dimension":"ROWS","length":END-CUR[sid]}})
    for name,ci in dd.items():
        R.append({"setDataValidation":{"range":{"sheetId":sid,"startRowIndex":1,"endRowIndex":END,"startColumnIndex":ci,"endColumnIndex":ci+1},
          "rule":{"condition":{"type":"ONE_OF_RANGE","values":[{"userEnteredValue":f"='Dropdown Lists'!${LCOL[name]}$2:${LCOL[name]}$300"}]},"strict":name in STRICT,"showCustomUi":True}}})
    for name,ci in dates.items():
        R.append({"setDataValidation":{"range":{"sheetId":sid,"startRowIndex":1,"endRowIndex":END,"startColumnIndex":ci,"endColumnIndex":ci+1},
          "rule":{"condition":{"type":"DATE_IS_VALID"},"strict":False}}})
        R.append({"repeatCell":{"range":{"sheetId":sid,"startRowIndex":CUR[sid],"endRowIndex":END,"startColumnIndex":ci,"endColumnIndex":ci+1},
          "cell":{"userEnteredFormat":{"numberFormat":{"type":"DATE","pattern":"yyyy-mm-dd"},"horizontalAlignment":"CENTER"}},"fields":"userEnteredFormat(numberFormat,horizontalAlignment)"}})
    if "PDI Done" in dd:
        ci=dd["PDI Done"]
        R.append({"findReplace":{"find":"No","replacement":"","matchCase":True,"matchEntireCell":True,"range":{"sheetId":sid,"startRowIndex":1,"endRowIndex":END,"startColumnIndex":ci,"endColumnIndex":ci+1}}})
    R.append({"setBasicFilter":{"filter":{"range":{"sheetId":sid,"startRowIndex":0,"endRowIndex":END,"startColumnIndex":0,"endColumnIndex":nc}}}})
json.dump(R,open('out/dv_requests.json','w'),separators=(',',':'))
print(len(R), len(json.dumps(R,separators=(',',':'))))
