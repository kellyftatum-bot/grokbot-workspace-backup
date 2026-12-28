import openpyxl, re
wb = openpyxl.load_workbook("/workspace/inventory/BEC_Inventory_Tracker.xlsx")
ws = wb["Bucket Master"]
tot = [0]*6; tot_all=[0]*6
parts = ["K7910B","K7937B","K7870","K7442","K7427","K7917","K7918","K7922","K7474","K7875","K7874","K7872","K7978"]
for r in range(3, ws.max_row+1):
    p = ws.cell(r,5).value
    if ws.cell(r,1).value == "TOTAL:":
        print("TOTAL row", r, [ws.cell(r,c).value for c in range(7,13)]); break
    if not p: continue
    for j in range(6):
        tot[j] += ws.cell(r,19+j).value or 0
    base = re.sub(r"-?WB$|-08$","",str(p).upper())
    if any(base == x or re.fullmatch(x+"[A-Z]", base) for x in parts):
        print(r, p, [ws.cell(r,c).value for c in range(7,14)], "| cnt", [ws.cell(r,c).value for c in range(19,25)], "|", (ws.cell(r,16).value or "")[:150])
print("helper totals", tot)
