import csv
TABS = {
 "Sandy Equipment":"snap_Sandy_Equipment.csv",
 "Springville Equipment":"snap_Springville_Equipment.csv",
 "St. George Equipment":"snap_St_George_Equipment.csv",
 "Sandy Loose Attachments":"snap_Sandy_Loose_Attachments.csv",
 "Springville Loose Attachments":"snap_Springville_Loose_Attachments.csv",
 "St. George Loose Attachments":"snap_St_George_Loose_Attachments.csv",
 "Used Equipment":"snap_Used_Equipment.csv",
 "On Order":"snap_On_Order.csv",
 "Sold Sheet ":"snap_Sold_Sheet.csv",
 "We Owe ":"snap_We_Owe.csv",
 "Review log":"snap_Review_log.csv",
}
def load(t):
    return list(csv.reader(open(TABS[t])))
def norm(s):
    return ''.join(ch for ch in str(s).upper() if ch.isalnum())
