import openpyxl,warnings,pickle
warnings.filterwarnings('ignore')
wb=openpyxl.load_workbook('live_20261207.xlsx',data_only=True)
d={}
for n in ['Sandy Equipment','Sandy Loose Attachments','Springville Equipment','Springville Loose Attachments','St. George Equipment','St. George Loose Attachments','Sold Sheet ','Review','Review log']:
    ws=wb[n]
    d[n.strip()]=[list(r) for r in ws.iter_rows(values_only=True)]
pickle.dump(d,open('d.pkl','wb'))
for k,v in d.items():
    rows=[r for r in v if any(c not in (None,'') for c in r)]
    print(k,len(v),len(rows)); print(v[0]); print(v[1]); print(v[2])
