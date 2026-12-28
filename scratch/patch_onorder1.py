p='/workspace/inventory/build_tracker.py'
src=open(p).read()
def rep(old,new,cnt=1):
    global src
    assert src.count(old)==cnt, (src.count(old), old[:80])
    src=src.replace(old,new)

rep('''import sys, re, zipfile, warnings, html, datetime as dt''','''import sys, os, glob, re, zipfile, warnings, html, datetime as dt''')
rep('''LOCS = ["Sandy", "Springville", "St. George"]''','''LOCS = ["Sandy", "Springville", "St. George"]

# ---- on-order files (Kubota order exports etc.): every .xlsx dropped in this folder is read
ON_ORDER_DIR = os.environ.get("BEC_ON_ORDER_DIR", "/workspace/inventory/on_order")
# Ship-to dealer # -> location. The Kubota export only shows dealer numbers (57205 / 57210 / 57215), not
# location names, so lines stay "Unassigned" until Kelly confirms the mapping, e.g.
#   DEALER_LOCATIONS = {"57205": "Sandy", "57210": "Springville", "57215": "St. George"}
DEALER_LOCATIONS = {}
UNASSIGNED = "Unassigned"
COUNT_CANCELLED_AS_ON_ORDER = False   # Kubota lines with Order Status 'Cancelled' are shown but not counted
# Delivery-date column, in order of preference (first header that matches wins)
DELIVERY_COL_PATTERNS = [r"^est\\.?\\s*delivery\\s*date$", r"^estimated\\s+delivery", r"^delivery\\s*date$", r"^eta$",
                         r"^expected\\s+deliver", r"deliver(y|ed)?\\s*date"]''')
open(p,'w').write(src); print('ok')
