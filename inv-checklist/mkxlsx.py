import pickle,openpyxl,collections,re
from openpyxl.styles import Font,PatternFill,Alignment
from openpyxl.utils import get_column_letter
final=pickle.load(open('final.pkl','rb'))
TABS={'Sandy Equipment':1548844889,'Sandy Loose Attachments':1681200671,'Springville Equipment':91588162,'Springville Loose Attachments':507786772,'St. George Equipment':1610182319,'St. George Loose Attachments':1492498688}
SID='1UIWPQ3MTNoFvee9KtKDzQ36tyD4H0WEz-2nnWEXW4dY'
wb=openpyxl.Workbook(); wb.remove(wb.active)
H=['Done','Tab','Row','Model / Part','Serial','Issue','What to check or fix','Other location involved']
W=[7,26,8,20,26,80,58,20]
bad=re.compile(r'\b(bot|bots|AI|automat\w*|script|builder)\b',re.I)
for store in ['Sandy','Springville','St. George']:
    ws=wb.create_sheet(store)
    ws.append(H)
    rows=[i for i in final if i['store']==store]
    for i in rows:
        iss=i['issue']
        if i['cat']=='Blank field' and iss.startswith('Blank: '): iss='Blank field: '+iss[7:]
        elif i['cat']=='Blank field': iss='Blank field: '+iss
        else: iss=f"{i['cat']}: {iss}"
        for t in (iss,i['fix']):
            assert not bad.search(t),t
        r=i['row']
        url=f"https://docs.google.com/spreadsheets/d/{SID}/edit#gid={TABS[i['tab']]}&range=A{r}"
        ws.append([False,i['tab'],f'=HYPERLINK("{url}",{r})',i['model'] or None,i['serial'] or None,iss,i['fix'],i['other'] or None])
    for c in range(1,9):
        cell=ws.cell(1,c); cell.font=Font(bold=True,color='FFFFFF'); cell.fill=PatternFill('solid',fgColor='1F3864'); cell.alignment=Alignment(vertical='center',wrap_text=True)
        ws.column_dimensions[get_column_letter(c)].width=W[c-1]*1.0/1.1 if False else W[c-1]
    for row in ws.iter_rows(min_row=2):
        for c in row: c.alignment=Alignment(vertical='top',wrap_text=(c.column in(6,7,4,5,8)))
        row[2].font=Font(color='1155CC',underline='single')
    ws.freeze_panes='A2'
    ws.auto_filter.ref=f"A1:H{len(rows)+1}"
    print(store,len(rows))
wb.save('BEC Inventory Checklist by Location 2026-12-07.xlsx')
