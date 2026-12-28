#!/usr/bin/env python3
"""
Werk-Brau order confirmation parser (reusable for month-end batches).

    python3 werkbrau.py confirmation1.pdf [confirmation2.pdf ...] -o on_order/werkbrau_on_order_batchN.csv

Reads the PDF with `pdftotext -layout`, pulls the header (order no, order date, PO, ship-to,
approx. ship date, quote no) and every line item (part no, description, KUBOTA fit text, spec
lines, qty, unit price, amount). FREIGHT / price-less lines are skipped (listed in "skipped").
The line sum is checked against "Total USD". build_tracker.py imports this module to read
Werk-Brau confirmation PDFs dropped straight into on_order/ and to read the structured CSV.
"""
import re, sys, csv, subprocess, datetime as dt

CSV_COLUMNS = ["order_no", "order_date", "po", "ship_to_city", "location", "part_no", "base_part", "description",
               "machine_fit", "qty", "unit_price", "line_amount", "approx_ship_date", "details"]
# columns that identify a Werk-Brau structured CSV (header signature)
CSV_SIGNATURE = {"ORDER_NO", "ORDER_DATE", "PO", "PART_NO", "BASE_PART", "MACHINE_FIT", "QTY", "UNIT_PRICE", "APPROX_SHIP_DATE"}
SUFFIX_RX = re.compile(r"-?WB$", re.I)
ITEM_RX = re.compile(r"^([A-Z0-9][A-Z0-9./-]*)\s{2,}(.+?)\s{2,}(\d+(?:\.\d+)?)(?:\s+([\d,]+\.\d{2}))?(?:\s+([\d,]+\.\d{2}))?\s*$")
FOOTER_RX = re.compile(r"^\s{0,2}\S|Werk-Brau\.com|Page\s+\d+\|\d+")

def base_part(part):
    return SUFFIX_RX.sub("", part.strip().upper())

def pdf_text(path):
    return subprocess.run(["pdftotext", "-layout", path, "-"], capture_output=True, text=True, check=True).stdout

def is_confirmation(text):
    return bool(re.search(r"Werk-?\s?Brau\s+Order\s+Confirmation", text, re.I))

def _money(t):
    return float(t.replace(",", "")) if t else None

def _value_row(lines, label_rx):
    """Label row followed by a value row: slice the value row at the label column starts."""
    for i, ln in enumerate(lines):
        if re.search(label_rx, ln) and i + 1 < len(lines):
            labels = [(m.start(), m.group(0).strip()) for m in re.finditer(r"\S+(?: \S+)*", ln)]
            val = lines[i + 1]
            out = {}
            for j, (st, lab) in enumerate(labels):
                en = labels[j + 1][0] if j + 1 < len(labels) else None
                out[lab] = val[st:en].strip() if st < len(val) else ""
            return out
    return {}

def _md_date(t, ref):
    """'11/12' (no year) -> next 11/12 on/after the order date; full dates parsed as-is."""
    t = t.strip()
    for fmt in ("%m/%d/%y", "%m/%d/%Y", "%Y-%m-%d"):
        try:
            return dt.datetime.strptime(t, fmt).date()
        except ValueError:
            pass
    m = re.fullmatch(r"(\d{1,2})/(\d{1,2})", t)
    if m and ref:
        d = dt.date(ref.year, int(m.group(1)), int(m.group(2)))
        return d if d >= ref else dt.date(ref.year + 1, d.month, d.day)
    return None

def parse_confirmation(text, source=""):
    lines = text.splitlines()
    o = {"source": source, "order_no": "", "order_date": None, "po": "", "salesperson": "", "terms": "", "quote_no": "",
         "ship_date_raw": "", "approx_ship_date": None, "ship_to": [], "ship_to_city": "", "ship_to_state": "",
         "total": None, "lines": [], "skipped": [], "warnings": []}
    m = re.search(r"Order\s+Confirmation\s*\n\s*(\d{4,})", text)
    o["order_no"] = m.group(1) if m else ""
    # ship-to block: middle column under "Ship-to Address", up to the vendor address column
    for i, ln in enumerate(lines):
        c = ln.find("Ship-to Address")
        if c >= 0:
            nxt = re.search(r"\S", ln[c + len("Ship-to Address"):])
            c2 = c + len("Ship-to Address") + nxt.start() if nxt else None
            for ln2 in lines[i + 1:i + 8]:
                part = ln2[c:c2].strip() if len(ln2) > c else ""
                if not part:
                    break
                o["ship_to"].append(part)
            break
    for part in o["ship_to"]:
        mm = re.match(r"^(.+?),\s*([A-Z]{2})\s+\d{5}", part)
        if mm:
            o["ship_to_city"], o["ship_to_state"] = mm.group(1).strip(), mm.group(2)
    h1 = _value_row(lines, r"^\s*Order Date\s{2,}")
    h2 = _value_row(lines, r"^\s*Approx\. Ship Date")
    o["order_date"] = _md_date(h1.get("Order Date", ""), None)
    o["salesperson"], o["terms"], o["po"] = h1.get("Salesperson", ""), h1.get("Payment Terms", ""), h1.get("Purchase Order Number", "")
    o["ship_date_raw"], o["quote_no"] = h2.get("Approx. Ship Date", ""), h2.get("Quote No.", "")
    o["approx_ship_date"] = _md_date(o["ship_date_raw"], o["order_date"])
    mt = re.search(r"Total\s+USD\s+([\d,]+\.\d{2})", text)
    o["total"] = _money(mt.group(1)) if mt else None
    # line items
    started, cur = False, None
    for ln in lines:
        if re.match(r"^No\.\s{2,}Description", ln):
            started = True
            continue
        if not started or not ln.strip():
            continue
        if re.search(r"Total\s+USD", ln):
            break
        mi = ITEM_RX.match(ln)
        if mi and not ln.startswith(" "):
            part, desc, qty, unit, amt = mi.groups()
            if part.upper() == "FREIGHT" or unit is None:
                o["skipped"].append(ln.strip())
                cur = None
                continue
            cur = {"part_no": part, "base_part": base_part(part), "description": desc.strip(), "qty": float(qty),
                   "unit_price": _money(unit), "line_amount": _money(amt), "fit": [], "details": []}
            o["lines"].append(cur)
            continue
        if re.match(r"^\s{8,}\S", ln) and cur is not None:     # continuation (may follow a page break)
            t = ln.strip()
            (cur["fit"] if re.match(r"^KUBOTA\b", t) else cur["details"]).append(t)
            continue
        # page footer / repeated page header / boilerplate: ignored, item stays open for spill-over lines
    for ln_ in o["lines"]:
        ln_["machine_fit"] = " ; ".join(ln_.pop("fit"))
        ln_["details"] = " | ".join(ln_["details"])
        q = ln_["qty"]; ln_["qty"] = int(q) if q.is_integer() else q
        if ln_["line_amount"] is not None and abs(ln_["qty"] * ln_["unit_price"] - ln_["line_amount"]) > 0.01:
            o["warnings"].append("%s: qty x unit price %.2f != line amount %.2f" % (ln_["part_no"], ln_["qty"] * ln_["unit_price"], ln_["line_amount"]))
    s_ = round(sum(x["line_amount"] or 0 for x in o["lines"]), 2)
    o["line_sum"] = s_
    if o["total"] is not None and abs(s_ - o["total"]) > 0.01:
        o["warnings"].append("line amounts sum to %.2f but Total USD is %.2f" % (s_, o["total"]))
    if not o["order_no"]: o["warnings"].append("order number not found")
    if not o["lines"]: o["warnings"].append("no line items found")
    if o["approx_ship_date"] is None: o["warnings"].append("approx. ship date '%s' not understood" % o["ship_date_raw"])
    return o

def parse_pdf(path):
    return parse_confirmation(pdf_text(path), path)

def csv_rows(order, location=""):
    rows = []
    for ln in order["lines"]:
        rows.append({"order_no": order["order_no"], "order_date": order["order_date"].isoformat() if order["order_date"] else "",
                     "po": order["po"], "ship_to_city": order["ship_to_city"].title(), "location": location,
                     "part_no": ln["part_no"], "base_part": ln["base_part"], "description": ln["description"],
                     "machine_fit": ln["machine_fit"], "qty": ln["qty"], "unit_price": "%.2f" % ln["unit_price"],
                     "line_amount": "%.2f" % ln["line_amount"],
                     "approx_ship_date": order["approx_ship_date"].isoformat() if order["approx_ship_date"] else order["ship_date_raw"],
                     "details": ln["details"]})
    return rows

CITY_LOC = [(r"\bSANDY\b", "Sandy"), (r"\bSPRINGVILLE\b", "Springville"), (r"\bST\.?\s*GEORGE\b|\bWASHINGTON\b", "St. George")]
def city_location(order):
    t = " ".join([order["ship_to_city"]] + order["ship_to"]).upper()
    return next((loc for rx, loc in CITY_LOC if re.search(rx, t)), "")

if __name__ == "__main__":
    args = sys.argv[1:]
    out = None
    if "-o" in args:
        i = args.index("-o"); out = args[i + 1]; del args[i:i + 2]
    allrows = []
    for p in args:
        o = parse_pdf(p)
        print("%s: order %s, %d lines, %s units, lines %.2f vs total %s, ship %s, PO %r, ship-to %s%s"
              % (p, o["order_no"], len(o["lines"]), sum(x["qty"] for x in o["lines"]), o["line_sum"], o["total"],
                 o["approx_ship_date"], o["po"], o["ship_to_city"], ("; WARN " + "; ".join(o["warnings"])) if o["warnings"] else ""), file=sys.stderr)
        allrows += csv_rows(o, city_location(o))
    if out:
        with open(out, "w", newline="") as fh:
            w = csv.DictWriter(fh, CSV_COLUMNS); w.writeheader(); w.writerows(allrows)


def stock_only_exclusion(po, status=""):
    """Kelly's stock-only rule: never count ambiguous/non-stock customer POs."""
    if re.search(r"cancel", str(status), re.I):
        return "Cancelled - not counted"
    if re.search(r"customer|retail|sold", str(po), re.I):
        return "Customer/retail order - not counted"
    # Kelly 2026-12-08: Werk Brau lines count even when the PO is not a STOCK PO
    # (her On Order tab counts them); see non_stock_note() for the info flag.
    return ""


def non_stock_note(po):
    return "" if re.search(r"\bSTOCK\b", str(po), re.I) else "Not a STOCK PO - counted per Kelly"


def read_open_orders_xlsx(path):
    """Read actual outstanding quantities from Data, never the COUNT pivots.

    None means not this vendor export. Dates/prices/ship-to are preserved.
    """
    import openpyxl
    w = openpyxl.load_workbook(path, data_only=True, read_only=True)
    try:
        if "Data" not in w.sheetnames:
            return None
        s = w["Data"]
        rows = s.iter_rows(values_only=True)
        headers = next(rows)
        # Ship_to_City is optional: the 2026-12-08 Werk Brau export has no ship-to columns.
        required = {"Document_No", "External_Document_No", "Part_No", "Outstanding_Qty", "Requested_Delivery_Date"}
        if not required.issubset(set(headers)):
            return None
        result = []
        for rn, row in enumerate(rows, 2):
            x = dict(zip(headers, row))
            if not x.get("Part_No"):
                continue
            def text(v):
                if v is None: return ""
                if hasattr(v, "date"): return v.date().isoformat()
                return str(v).strip()
            d = {"order_no": text(x.get("Document_No")), "order_date": text(x.get("Order_Date")),
                 "po": text(x.get("External_Document_No")), "ship_to_city": text(x.get("Ship_to_City")),
                 "ship_to": text(x.get("Ship_to_Address")), "part_no": text(x.get("Part_No")),
                 "base_part": base_part(text(x.get("Part_No"))), "description": text(x.get("Part_Description")),
                 "qty": text(x.get("Outstanding_Qty")), "line_amount": text(x.get("Line_Amount_Excl_Tax")),
                 "approx_ship_date": text(x.get("Requested_Delivery_Date")), "quote_no": text(x.get("Quote_No")),
                 "status": text(x.get("Status")), "order_line": text(x.get("Line_No")), "source_row": rn,
                 "no_ship_to_column": "Ship_to_City" not in headers,
                 "details": "Original quantity: %s; Outstanding quantity: %s; Notes: %s" %
                            (text(x.get("Quantity")), text(x.get("Outstanding_Qty")), text(x.get("Notes")))}
            result.append(d)
        return result
    finally:
        w.close()
