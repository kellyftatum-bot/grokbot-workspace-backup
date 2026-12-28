import csv, json, os, openpyxl, warnings
warnings.filterwarnings("ignore")
O = os.environ["OUT"]
TPL = openpyxl.load_workbook("../cleanup_2026-12-02/copy_after_edit7.xlsx")
def rd(tab): return list(csv.reader(open(f"{O}/{tab}.tsv"), delimiter="\t", quoting=csv.QUOTE_NONE))
def wr(tab, rows):
    with open(f"{O}/{tab}.tsv", "w") as f:
        for r in rows: f.write("\t".join(x.replace("\t", " ").replace("\n", " ") for x in r) + "\n")
L = TPL["Legend"]
leg = [[str(L.cell(r, j).value or "") for j in range(1, 4)] for r in range(1, L.max_row + 1)]
leg[0][0] = "ABOUT THIS LAYOUT"
leg[1] = ["Made", "2026-12-02: the store tabs were converted to this layout. A full copy of the file as it stood just before the change was saved as 'BEC Wholegoods - Backup before new layout 2026-12-02'.", ""]
leg[2] = ["Updates", "All Inventory, All Attachments and Counts are values taken from the cleaned store tabs on 2026-12-02 and do not recalculate when store tabs are edited.", ""]
leg[3][1] = leg[3][1].replace("Every inventory row from the original is kept", "Every inventory row from the old layout is kept").replace("Source Row = the row number on the original tab.", "Source Row = the row number on the old-layout tab.")
leg[4] = ["Old layout", "The old-layout store tabs are kept at the end of this file (hidden, named '... (old layout)') for reference.", ""]
leg[5][1] = leg[5][1].replace("'Inventoried 11/5'", "'Inventoried 11/16'")
for r in leg:
    for j in range(3):
        r[j] = r[j].replace("(original)", "(old layout)").replace("row fill in the original", "row fill in the old layout").replace("boxes from the original", "boxes from the old layout")
rep = {"O (unlabeled Date-Out)": "O Date out", "A-C Inventoried 11/5, 11/16, 11/20": "A-C Inventoried 11/16, 11/20, 12/4", "D Attachments": "E Attachments",
       "E on part rows": "F on part rows", "E on serial lines": "F on serial lines", "G QTY / F QOO": "H QTY / G QOO", "H / I / J / K": "I / J / K / L",
       "B-C Inventoried 11/13, 11/18": "B-D Inventoried 11/13, 11/18, 12/3"}
for r in leg:
    if r[1] in rep: r[1] = rep[r[1]]
wr("Legend", leg)
# Review: add list-check items for values not on a dropdown list (excluding pre-existing non-date junk already listed)
chk = json.load(open(f"{O}/check.json"))
rv = rd("Review"); n = int(float(rv[-1][0]))
for tab, row, col, val in chk["invalid"]:
    if col in ("Intake Date", "Out Date", "Last Inventory Check") or tab.startswith("All "): continue
    rows = rd(tab); h = rows[0]; r = dict(zip(h, rows[row - 1]))
    n += 1
    rv.append([str(n), "Value not on dropdown list", tab, r.get("Source Row", ""), r.get("Branch", ""), r.get("Machine Model", r.get("Attachment Part Number", "")), r.get("Serial Number", r.get("Serial / ID", "")),
               f"{col} '{val}' is not on the Dropdown Lists tab; add it to the list or pick a listed value"])
wr("Review", rv)
print(len(leg), len(rv), rv[-1])
