import openpyxl,warnings,pickle,sys
warnings.filterwarnings('ignore')
f=sys.argv[1]; out=sys.argv[2]
wb=openpyxl.load_workbook(f,data_only=True)
d={}
for n in ['Sandy Equipment','Sandy Loose Attachments','Springville Equipment','Springville Loose Attachments','St. George Equipment','St. George Loose Attachments','Sold Sheet ','Review','Review log']:
    d[n.strip()]=[list(r) for r in wb[n].iter_rows(values_only=True)]
pickle.dump(d,open(out,'wb'))
