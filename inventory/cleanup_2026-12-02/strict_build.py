import json
END=1000
LC={"Branch":"A","Location":"B","Machine Model":"C","Model Group":"D","Salesman":"E","Status":"F","Status Group":"G","PDI Done":"H"}
EQ={"Location":1,"Machine Model":2,"Salesman":7,"Model Group":18}; EQD=[11,12,15]
LA={"Location":1,"Salesman":10}; LAD=[13]
AI={"Location":1,"Machine Model":2,"Salesman":7,"Model Group":13}; AID=[10,11,12]
T=[(910000011,EQ,EQD,'eq'),(910000012,EQ,EQD,'eq'),(910000013,EQ,EQD,'eq'),(910000021,LA,LAD,'la'),(910000022,LA,LAD,'la'),(910000023,LA,LAD,'la'),(910000001,AI,AID,'ai')]
def col(i): return chr(65+i)
R=[]
for sid,dd,dates,k in T:
    for n,ci in dd.items():
        R.append({"setDataValidation":{"range":{"sheetId":sid,"startRowIndex":1,"endRowIndex":END,"startColumnIndex":ci,"endColumnIndex":ci+1},"rule":{"condition":{"type":"ONE_OF_RANGE","values":[{"userEnteredValue":f"='Dropdown Lists'!${LC[n]}$2:${LC[n]}$300"}]},"strict":True,"showCustomUi":True}}})
    for ci in dates:
        R.append({"setDataValidation":{"range":{"sheetId":sid,"startRowIndex":1,"endRowIndex":END,"startColumnIndex":ci,"endColumnIndex":ci+1},"rule":{"condition":{"type":"DATE_IS_VALID"},"strict":True}}})
    if k=='eq': req=[0,1,2,3,5]; cond='OR($T2="Unit",AND(LEN($T2)=0,OR(LEN(TRIM($C2))>0,LEN(TRIM($D2))>0)))'
    elif k=='ai': req=[0,1,2,3,5]; cond='OR(LEN(TRIM($C2))>0,LEN(TRIM($D2))>0)'
    else: req=[0,3,9]; cond='OR($Q2="Unit",$Q2="Single-Line Item",$Q2="Count Line",AND(LEN($Q2)=0,OR(LEN(TRIM($D2))>0,LEN(TRIM($F2))>0)))'
    for ci in req:
        R.append({"addConditionalFormatRule":{"index":0,"rule":{"ranges":[{"sheetId":sid,"startRowIndex":1,"endRowIndex":END,"startColumnIndex":ci,"endColumnIndex":ci+1}],"booleanRule":{"condition":{"type":"CUSTOM_FORMULA","values":[{"userEnteredValue":f"=AND(LEN(TRIM({col(ci)}2))=0,{cond})"}]},"format":{"backgroundColor":{"red":0.957,"green":0.8,"blue":0.8}}}}}})
R.append({"appendCells":{"sheetId":910000005,"fields":"userEnteredValue","rows":[{"values":[{"userEnteredValue":{"stringValue":"Strict lists and required fields"}},{"userEnteredValue":{"stringValue":"All dropdowns and date columns accept only values from their list or a valid date; to allow a new spot, model, salesperson or other option, add it on the Dropdown Lists tab first. A light red cell means a required field is blank on an inventory row (equipment: Branch, Location, Machine Model, Serial Number, Status Group; loose attachments: Branch, Attachment Part Number, Status Group)."}}]}]}})
json.dump(R,open('out/strict_requests.json','w'),separators=(',',':'))
print(len(R)); print(json.dumps(R,separators=(',',':')))
