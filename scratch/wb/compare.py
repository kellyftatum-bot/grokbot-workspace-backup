import openpyxl
def load(p):
    wb = openpyxl.load_workbook(p)
    ws = wb["On Order"]
    hdr = [c.value for c in ws[1]]
    rows = [dict(zip(hdr, [c.value for c in r])) for r in ws.iter_rows(min_row=2)]
    wbl = [r for r in rows if r["Vendor"] == "Werk Brau"]
    bm = wb["Bucket Master"]
    tr = next(r for r in range(3, bm.max_row+1) if bm.cell(r,1).value == "TOTAL:")
    helper = [sum(bm.cell(r,19+j).value or 0 for r in range(3,tr)) for j in range(6)]
    return wb, hdr, rows, wbl, helper
A = load("/workspace/inventory/BEC_Inventory_Tracker.xlsx")
B = load("/workspace/scratch/wb/tracker_pdfonly.xlsx")
key = lambda r: (r["SO #"], r["Part # / Model"], r["Qty"], r["Location"], str(r["Delivery Date"]), r["Counts as On Order"], r["Flags"])
print("CSV build WB lines", len(A[3]), "units", sum(r["Qty"] for r in A[3]), "| PDF-only build WB lines", len(B[3]), "units", sum(r["Qty"] for r in B[3]))
print("same lines (order, part, qty, loc, date, counts, flags):", sorted(map(key, A[3])) == sorted(map(key, B[3])))
print("BM helper totals CSV", A[4], "PDF-only", B[4])
print("Source files in CSV build:", sorted({r["Source File"] for r in A[3]}))
for r in A[3][:3] + [x for x in A[3] if x["SO #"] == "190324"][:2]:
    print({k: r[k] for k in ("Record ID","Vendor","Type","Derived Status","Counts as On Order","Flags","Delivery Date","Delivery Date Source","Location","Item Class","Model Family","Part # / Model","Description","Qty","SO Date","SO #","Dealer PO#","For Machine / Notes","Other Columns (raw)","Source File","Source Row")})
# sort check: vendor sequence
seq = []
for r in A[2]:
    if not seq or seq[-1] != r["Vendor"]: seq.append(r["Vendor"])
print("vendor order on On Order tab:", seq)
print("first header cols:", A[1][:4])
iss = A[0]["Issues"]; ih = [c.value for c in iss[1]]
wbi = [dict(zip(ih, [c.value for c in r])) for r in iss.iter_rows(min_row=2) if "Werk" in str(r[2].value) + str(r[3].value)]
print("WB issues", len(wbi)); print(wbi[0] if wbi else None)
