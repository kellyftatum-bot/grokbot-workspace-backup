from datetime import date
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.table import Table, TableStyleInfo, TableColumn
from openpyxl.worksheet.datavalidation import DataValidation

rows = [
("Lark","Todd","TJ","4/27/1984"),("Thomas","Aydin","AJ","4/22/2004"),("Baert","Victor","","8/26/1989"),
("Eddy","Mark","","8/28/1968"),("Helco","Ryley","","8/28/2001"),("Lamb","Kara","","8/1/1975"),
("Madruga","Mason","","8/27/2007"),("McAnarney","Jordan","","12/25/1989"),("Pugh","Brendon","","12/3/1997"),
("West","Adam","","12/10/1982"),("Borsom","Abigail","Abbey","2/11/2000"),("Griff","Monika","","2/23/1972"),
("Pruyt","Scott","","2/4/1957"),("Wood","Christin","Chris","2/3/1977"),("Abul Hamid","Eliyas","","1/1/1992"),
("Anderson","David","","1/9/1965"),("Howells","James","","1/16/1956"),("Owens","Kenneth","Kenny","1/14/1972"),
("Wiley","Austin","","1/12/1994"),("Flores","Wendell","","7/15/1995"),("Crandall","John","","6/29/1947"),
("Dickson","Laura","","6/2/1983"),("Duchow","Jason","","6/20/1986"),("Frye","William","Keith","6/15/1993"),
("Mounarath","Seaver","","6/30/1992"),("Hampton","Jessica","Jess","3/15/1978"),("McFate","Ryan","","3/18/1992"),
("Adams","Randall","Randy","5/7/1971"),("Francone","Armond","Skip","5/25/1954"),("Hooton","Mark","","5/17/1965"),
("Ferguson","Kelly","","11/10/1986"),("Hansen","Cory","","11/6/1961"),("Lambrose","Robert","Andy","11/28/1981"),
("Moore","Harrison","Harry","11/14/2006"),("Wimmer","Jarad","","10/16/2001"),("Knudsen","John","","9/19/1990"),
]
def d(s):
    m,dd,y=map(int,s.split("/")); return date(y,m,dd)
data=sorted([(a,b,c,d(s)) for a,b,c,s in rows], key=lambda r:(r[3].month,r[3].day,r[0]))
assert len(data)==36

wb=Workbook(); ws=wb.active; ws.title="Birthdays"
hdr=["Last Name","First Name","Goes By","Birthday (DOB)","Month","Month #","Day","Invite Name","Notes"]
ws.append(hdr)
for i,(a,b,c,dt) in enumerate(data, start=2):
    ws.append([a,b,c or None,dt,
      f'=IF(D{i}="","",TEXT(D{i},"mmmm"))',
      f'=IF(D{i}="","",MONTH(D{i}))',
      f'=IF(D{i}="","",DAY(D{i}))',
      f'=IF(A{i}="","",IF(C{i}<>"",C{i},B{i})&" "&A{i})', None])
    ws.cell(i,4).number_format="m/d/yyyy"
last=len(data)+1
tab=Table(displayName="Birthdays", ref=f"A1:I{last}")
tab.tableStyleInfo=TableStyleInfo(name="TableStyleMedium7", showRowStripes=True)
tab.tableColumns=[TableColumn(id=i+1,name=n) for i,n in enumerate(hdr)]
calc={"Month":'IF(Birthdays[[#This Row],[Birthday (DOB)]]="","",TEXT(Birthdays[[#This Row],[Birthday (DOB)]],"mmmm"))',
      "Month #":'IF(Birthdays[[#This Row],[Birthday (DOB)]]="","",MONTH(Birthdays[[#This Row],[Birthday (DOB)]]))',
      "Day":'IF(Birthdays[[#This Row],[Birthday (DOB)]]="","",DAY(Birthdays[[#This Row],[Birthday (DOB)]]))',
      "Invite Name":'IF(Birthdays[[#This Row],[Last Name]]="","",IF(Birthdays[[#This Row],[Goes By]]<>"",Birthdays[[#This Row],[Goes By]],Birthdays[[#This Row],[First Name]])&" "&Birthdays[[#This Row],[Last Name]])'}
from openpyxl.worksheet.table import TableFormula
for col in tab.tableColumns:
    if col.name in calc:
        col.calculatedColumnFormula=TableFormula(attr_text=calc[col.name])
from openpyxl.worksheet.filters import AutoFilter
tab.autoFilter=AutoFilter(ref=f"A1:I{last}")
ws.add_table(tab)
for c in ws[1]:
    c.font=Font(bold=True,color="FFFFFF"); c.alignment=Alignment(horizontal="center")
widths=[16,14,11,16,12,9,7,22,30]
for i,w in enumerate(widths):
    ws.column_dimensions[chr(65+i)].width=w
for col in "EFG":
    for r in range(2,last+1): ws[f"{col}{r}"].alignment=Alignment(horizontal="center")
calc_fill=PatternFill("solid", fgColor="F2F2F2")
for col in "EFGH":
    for r in range(2,last+1): ws[f"{col}{r}"].fill=calc_fill
ws.freeze_panes="A2"

h=wb.create_sheet("How to use")
lines=[("Office Birthday List: how to update",True),
("",False),
("• Add someone: click the first empty row right below the table and type Last Name, First Name, Goes By (optional nickname), and Birthday (DOB) as m/d/yyyy. The table grows on its own, and Month, Month #, Day, and Invite Name fill in automatically.",False),
("• Remove someone: right-click their row > Delete > Table Rows.",False),
("• Change a birthday or name: just type over it. Don't type in the gray formula columns (Month, Month #, Day, Invite Name).",False),
("• See one month: click the arrow on the Month header and pick that month. Clear the filter to see everyone again.",False),
("• Re-sort: click the Month # arrow > Sort Smallest to Largest, then the Day arrow (or Data > Sort by Month #, then Day).",False),
("• Invite Name uses 'Goes By' when filled in (e.g., TJ Lark), otherwise First Name. That's the name used in the monthly cupcake invite.",False),
("• Notes is optional (e.g., department, or 'skip in invite').",False),
("",False),
("Source: scanned list (PDF) from Kelly, converted Oct 6, 2026. 4 rows on the scan were blacked out and were not included.",False)]
for i,(t,b) in enumerate(lines, start=1):
    c=h.cell(i,1,t); c.font=Font(bold=b, size=14 if b else 11); c.alignment=Alignment(wrap_text=True, vertical="top")
h.column_dimensions["A"].width=110
wb.save("/workspace/personal/office-birthdays.xlsx")
print("ok", last)
