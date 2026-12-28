import sys; sys.path.insert(0,'/workspace/kubota-orders')
from load import load,fd
from collections import Counter,defaultdict
import csv
STORE={'57205':'Sandy','57210':'Springville','57215':'St. George'}
def key(r): return (str(r.get('Order#')),str(r.get('Order Line #')),str(r.get('Model')))
def fam(r):
    d=str(r.get('Product Description') or '')
    return d.split('-')[0].strip() if '-' in d else d.strip()
MACH={'CONSTRUCTION','COMPACT UTILITY','UTILITY VEHICLE','AG EQUIPMENT'}
_,old=load('/workspace/inventory/on_order/archive/kubota_on_order_2026-11-02.xlsx')
_,new=load('/workspace/kubota-orders/new_raw.xlsx')
old=[r for r in old if not str(r.get('Order#')).startswith('Applied')]
new=[r for r in new if not str(r.get('Order#')).startswith('Applied')]
O={key(r):r for r in old}; N={key(r):r for r in new}
