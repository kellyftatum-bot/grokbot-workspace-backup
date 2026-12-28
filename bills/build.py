import openpyxl, warnings, datetime as dt
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule, CellIsRule
from openpyxl.utils import get_column_letter as L
warnings.filterwarnings('ignore')
src = openpyxl.load_workbook('/workspace/bills/drive_original.xlsx')

D = dt.datetime
NOV, DEC = D(2026,11,1), D(2026,12,1)
PAYS = ['30th','5th','15th','20th']
# (bill, amount, due, paycheck, autopay, frequency, category, start, end, flag, notes)
bills = [
 # 30th paycheck (prior month's 30th funds early-month bills)
 ('Cyprus Mortgage',945.94,1,'30th','Yes','Monthly','Housing',None,None,'',''),
 ('Sentinel',34.54,1,'30th','Yes','Monthly','Insurance',None,None,'CHANGED','Was $35.54; actual autopay is $34.54'),
 ('Protective Life - Kelly',62.86,1,'30th','Yes','Monthly','Insurance',None,None,'',''),
 ('Peacock TV',3.22,1,'30th','Yes (card)','Monthly','Streaming',NOV,None,'NEW','Was missing from sheet'),
 ('Affirm/Shop Pay - 1st pmt of month',105.06,3,'30th','Yes','Every 2 weeks (temporary)','Buy now pay later',NOV,DEC,'NEW','Comfrt $52.29 (Nov 5, Dec 3) + Affirm Amazon $52.77 - same $105.06 you noted. Ends Dec; confirm Affirm dates in app'),
 ('Pets Best',40.53,4,'30th','Yes','Monthly','Pets',None,None,'',''),
 ('Guild Mortgage',1691.06,6,'30th','Yes','Monthly','Housing',None,None,'',''),
 # 5th paycheck
 ('Megaplex',35,5,'5th','Yes','Monthly','Entertainment',None,None,'',''),
 ('Testosterone',0,5,'5th','No','Monthly','Health',None,None,'CONFIRM','Amount blank in your sheet - fill in'),
 ('HBO',19.87,6,'5th','Yes','Monthly','Streaming',None,None,'',''),
 ('Sons of Norway',32.55,8,'5th','Yes','Monthly','Insurance',None,None,'CONFIRM','Rocket Money shows it coming out on the 1st, not the 8th'),
 ('NFL',16.11,8,'5th','Yes','Monthly','Streaming',None,None,'',''),
 ('Vivint',53.65,10,'5th','Yes','Monthly','Security',None,None,'NOTE','Rocket Money got a $7.50/mo discount - should show in 1-2 bills'),
 ('Fortiva',14.83,13,'5th','Yes','Monthly','Credit card',None,None,'',''),
 ('GoodLeap - Solar',75.48,14,'5th','Yes','Monthly','Loan',None,None,'',''),
 ('Enbridge Gas',50,15,'5th','Yes','Monthly','Utilities',None,None,'NOTE','Budget kept at $50; actual bills lately ~$19-21 (Oct $19.03 due 11/13)'),
 ('Savings Account (Sinking Funds)',0,15,'5th','No','Monthly','Savings',None,None,'','Sinking fund money is planned on each month tab (Sinking Funds section)'),
 ('Disney+ ESPN',38.67,16,'5th','Yes','Monthly','Streaming',None,None,'',''),
 ('Granger Hunter',78.54,25,'5th','Yes','Monthly','Utilities',None,None,'REVIEW','Statement $78.54 due 11/23. A separate $350.28 withdrawal on 10/25 is unexplained - check what it was'),
 ('HeyGen',55,30,'5th','Yes','Monthly','Software',None,None,'',''),
 # 15th paycheck
 ('Cyprus Credit',500,15,'15th','No','Monthly','Credit card',None,None,'',''),
 ('Cyprus Truck',898.42,15,'15th','Yes','Monthly','Loan',None,None,'',''),
 ('Grok / X Subscription',100,15,'15th','Yes','Monthly','Software',None,None,'CHANGED','Renews the 15th (was listed 29th on 30th paycheck); $100/mo from Nov 15'),
 ('ESPN',0,16,'15th','No','Monthly','Streaming',None,None,'CONFIRM','$0 in your sheet - included in Disney+ bundle? Delete if not needed'),
 ('Quantum Fiber',100,16,'15th','Yes','Monthly','Internet',None,None,'NOTE','$45 credit expected on next bill'),
 ('Protective Life - Jason',63.45,17,'15th','Yes','Monthly','Insurance',None,None,'',''),
 ('Rocky Mountain Power',65,17,'15th','Yes','Monthly','Utilities',None,None,'NOTE','Budget kept at $65; latest bill $39.45 (autopay 11/17)'),
 ('Starlink',10,18,'15th','Yes','Monthly','Internet',None,None,'',''),
 ('Affirm/Shop Pay - 2nd pmt of month',105.06,17,'15th','Yes','Every 2 weeks (temporary)','Buy now pay later',NOV,DEC,'NEW','Comfrt $52.29 (Nov 19, Dec 17) + Affirm Amazon $52.77. Ends Dec; confirm Affirm dates in app'),
 ('Service Financial',177,20,'15th','No','Monthly','Loan',None,None,'',''),
 ('Chicken Feed',100,20,'15th','No','Monthly','Household',None,None,'',''),
 ('T-Mobile',198,21,'15th','Yes','Monthly','Phone',None,None,'REVIEW','May end now that AT&T started - make sure you are not billed twice on the 21st'),
 ('MMA - Level 8',216.80,23,'15th','Yes','Every 4 weeks','Kids activity',None,None,'CHANGED','Was $217. Bills every 4 weeks (13x/yr) - one month a year has 2 charges'),
 ('Trash',37,29,'15th','Yes','Monthly','Utilities',None,None,'',''),
 # 20th paycheck
 ('GoodLeap - Siding',120.05,21,'20th','Yes','Monthly','Loan',None,None,'',''),
 ('AT&T Wireless - first bill',447.79,22,'20th','Yes','One time','Phone',NOV,NOV,'NEW','First bill (estimate) due Nov 22'),
 ('AT&T Wireless',307.24,22,'20th','Yes','Monthly','Phone',DEC,None,'NEW','~$307.24/mo from Dec 22 (includes Galaxy S26+ installment)'),
 ('M&T',437.13,25,'20th','Yes','Monthly','Loan',None,None,'CHANGED','Due the 25th (was 24th)'),
 ('Amazon Digital Services',23.63,27,'20th','Yes (card)','Monthly','Streaming',NOV,None,'NEW','Was missing; went up from $12.88 to $23.63 - check which service'),
 ('Intellipop',0,None,'20th','TBD','Monthly','TBD',NOV,None,'CONFIRM','You signed up - amount/due date TBD'),
 ('UTOPIA Fiber (internet)',0,None,'20th','TBD','Monthly','Internet',NOV,None,'CONFIRM','You signed up - amount/due date TBD. Will it replace Quantum Fiber?'),
]
spending = [('Gas',60),('Groceries (at least)',150),('Cash pulled out (Jason Pulls Off)',100),('Starbucks',25),("Transfer to Jason's spending account",500)]

wb = openpyxl.Workbook(); wb.remove(wb.active)
HDR = PatternFill('solid', fgColor='1F4E78'); WH = Font(bold=True, color='FFFFFF')
SUB = PatternFill('solid', fgColor='DDEBF7'); TOT = PatternFill('solid', fgColor='FFF2CC')
FLAGFILL = {'CHANGED':'FCE4D6','NEW':'E2EFDA','REVIEW':'FFC7CE','CONFIRM':'FFEB9C','NOTE':'EDEDED'}
INPUT = PatternFill('solid', fgColor='FFFFE0')
B = Font(bold=True); TITLE = Font(bold=True, size=14, color='1F4E78')
MONEY = '$#,##0.00'; thin = Side(style='thin', color='BFBFBF'); BOX = Border(top=thin,bottom=thin,left=thin,right=thin)
def hdr(ws, r, labels, c0=1):
    for i,t in enumerate(labels):
        c = ws.cell(r, c0+i, t); c.fill = HDR; c.font = WH; c.alignment = Alignment(wrap_text=True, vertical='center')
def widths(ws, w):
    for i,x in enumerate(w): ws.column_dimensions[L(i+1)].width = x

# ---------------- Setup ----------------
ws = wb.create_sheet('Setup')
ws['A1'] = 'Setup - paychecks & per-paycheck spending'; ws['A1'].font = TITLE
ws['A2'] = 'Yellow cells are inputs. Change a number here and every month tab, the Paycheck Plan and the Overview update.'
hdr(ws, 4, ['Paycheck','Amount ($)','Notes'])
pay_amt = {'30th':4000,'5th':1600,'15th':4000,'20th':1600}
pay_note = {'30th':"Prior month's 30th paycheck pays this month's early bills (1st-6th)",'5th':'','15th':'','20th':''}
PAYROW = {}
for i,p in enumerate(PAYS):
    r = 5+i; PAYROW[p] = r
    ws.cell(r,1,p); ws.cell(r,2,pay_amt[p]).number_format = MONEY; ws.cell(r,2).fill = INPUT; ws.cell(r,3,pay_note[p])
ws['A9'] = 'Total monthly income'; ws['A9'].font = B; ws['B9'] = '=SUM(B5:B8)'; ws['B9'].number_format = MONEY; ws['B9'].font = B

hdr(ws, 11, ['Per-paycheck spending (every paycheck)','Amount ($)','Notes'])
SPROW = []
for i,(n,a) in enumerate(spending):
    r = 12+i; SPROW.append(r)
    ws.cell(r,1,n); ws.cell(r,2,a).number_format = MONEY; ws.cell(r,2).fill = INPUT
ws.cell(14,3,"Your old 'Jason Pulls Off' line ($100 on every paycheck)")
ws.cell(16,3,"Your old sheet had $2,000/month 'Living Money' split evenly = $500 per paycheck. If you move $2,000 EVERY paycheck, change this to 2000.")
ws['A17'] = 'Spending + Jason transfer per paycheck (subtotal)'; ws['A17'].font = B; ws['B17'] = '=SUM(B12:B16)'
ws['A18'] = 'Per month (x 4 paychecks)'; ws['A18'].font = B; ws['B18'] = '=B17*COUNTA(A5:A8)'
for c in ('B17','B18'): ws[c].number_format = MONEY; ws[c].font = B; ws[c].fill = TOT
ws['C18'] = 'Includes $2,000/month to Jason\'s spending account ($500 x 4), same as your old Living Money line'

hdr(ws, 20, ['Planning assumption','Amount','Notes'])
ws['A21']='Starting General Savings'; ws['B21']=400
ws['A22']='Monthly General Savings (extra, manual)'; ws['B22']=0
ws['A23']='Cushion to keep each month (not swept to Savings)'; ws['B23']=100; ws['C23']='Leftover above this is moved to the Savings sinking fund each month (same as your old sheet)'
ws['A24']='Planning Start'; ws['B24']=D(2026,10,1); ws['B24'].number_format='mmm yyyy'
for r in (21,22,23): ws.cell(r,2).number_format = MONEY
for r in (21,22,23,24): ws.cell(r,2).fill = INPUT
ws['A26'] = "Your old sheet's $2,000 Monthly Living Money Floor = Transfer to Jason's spending account above ($500 per paycheck)."
ws['A26'].font = Font(italic=True, color='808080')
widths(ws,[46,14,90])
ws.freeze_panes = 'A5'

# ---------------- Bills master ----------------
wsb = wb.create_sheet('Bills')
wsb['A1'] = 'Bills - master list (edit bills here only)'; wsb['A1'].font = TITLE
wsb['A2'] = 'Start/End month: leave blank for ongoing bills. Temporary bills (Affirm, first AT&T bill) only show up in the months between Start and End. Flag colors: CHANGED = fixed from your old sheet, NEW = added, REVIEW / CONFIRM = please check.'
wsb['A2'].alignment = Alignment(wrap_text=True); wsb.row_dimensions[2].height = 30
cols = ['Bill','Amount ($)','Due Day','Paycheck','Autopay','Frequency','Category','Start Month','End Month','Flag','Notes / what changed']
hdr(wsb, 4, cols)
BROW = {}
for i,b in enumerate(bills):
    r = 5+i; BROW[b[0]] = r
    name,amt,due,pay,auto,freq,cat,st,en,flag,note = b
    for c,v in enumerate([name,amt,due,pay,auto,freq,cat,st,en,flag,note]):
        cell = wsb.cell(r,c+1,v); cell.border = BOX
    wsb.cell(r,2).number_format = MONEY
    wsb.cell(r,8).number_format = 'mmm yyyy'; wsb.cell(r,9).number_format = 'mmm yyyy'
    if flag:
        f = PatternFill('solid', fgColor=FLAGFILL[flag])
        wsb.cell(r,10).fill = f; wsb.cell(r,11).fill = f
    wsb.cell(r,11).alignment = Alignment(wrap_text=True, vertical='top')
NB = len(bills); BLAST = 4+NB
tr = BLAST+2
wsb.cell(tr,1,'Total regular monthly bills (ongoing, no end date)').font = B
wsb.cell(tr,2,f'=SUMIFS(B5:B{BLAST},I5:I{BLAST},"")').number_format = MONEY
wsb.cell(tr+1,1,'Temporary bills (Nov-Dec 2026 only)').font = B
wsb.cell(tr+1,2,f'=SUMIFS(B5:B{BLAST},I5:I{BLAST},"<>")').number_format = MONEY
for r in (tr,tr+1): wsb.cell(r,2).font = B; wsb.cell(r,2).fill = TOT
dv = DataValidation(type='list', formula1='"30th,5th,15th,20th"', allow_blank=True); wsb.add_data_validation(dv); dv.add(f'D5:D{BLAST+20}')
widths(wsb,[36,12,9,10,11,22,17,12,12,10,80])
wsb.freeze_panes = 'B5'
wsb.auto_filter.ref = f'A4:K{BLAST}'

# ---------------- Paycheck Plan ----------------
wp = wb.create_sheet('Paycheck Plan')
wp['A1'] = 'Paycheck Plan - where each paycheck goes'; wp['A1'].font = TITLE
wp['A2'] = 'Plan month:'; wp['B2'] = D(2026,12,1); wp['B2'].number_format='mmm yyyy'; wp['B2'].fill = INPUT; wp['B2'].font = B
wp['C2'] = '<- change to any month (1st of month) to see that month. Bills come from the Bills tab.'
hdr(wp, 4, ['Paycheck','Income ($)','Bills ($)','Gas/groceries/cash/Starbucks ($)',"Jason's account ($)",'Left over ($)','# bills'])
bl = f'Bills!$B$5:$B${BLAST}'; bp = f'Bills!$D$5:$D${BLAST}'; bs = f'Bills!$H$5:$H${BLAST}'; be = f'Bills!$I$5:$I${BLAST}'
def active_sum(pay_ref, month_ref):
    return (f'SUMPRODUCT(({bp}={pay_ref})*(({bs}="")+({bs}<={month_ref})>0)*(({be}="")+({be}>={month_ref})>0)*{bl})')
for i,p in enumerate(PAYS):
    r = 5+i
    wp.cell(r,1,p)
    wp.cell(r,2,f'=Setup!$B${PAYROW[p]}')
    wp.cell(r,3,'='+active_sum(f'$A{r}','$B$2'))
    wp.cell(r,4,'=SUM(Setup!$B$12:$B$15)')
    wp.cell(r,5,'=Setup!$B$16')
    wp.cell(r,6,f'=B{r}-C{r}-D{r}-E{r}')
    wp.cell(r,7,f'=COUNTIF({bp},A{r})')
wp.cell(9,1,'Total').font = B
for c in 'BCDEF': wp[f'{c}9'] = f'=SUM({c}5:{c}8)'; wp[f'{c}9'].font = B; wp[f'{c}9'].fill = TOT
for r in range(5,10):
    for c in range(2,7): wp.cell(r,c).number_format = MONEY
wp['A11'] = 'Every paycheck:'; wp['A11'].font = B
for i,(n,a) in enumerate(spending):
    wp.cell(12+i,1,f'=Setup!A{SPROW[i]}'); wp.cell(12+i,2,f'=Setup!B{SPROW[i]}').number_format = MONEY
wp.cell(17,1,'Subtotal').font = B; wp.cell(17,2,'=SUM(B12:B16)').number_format = MONEY; wp['B17'].font = B
wp['A19'] = 'Left over = Income - Bills - Spending - Jason transfer. On each month tab, the leftover (minus a small cushion) goes to the sinking funds and Savings.'
wp['A19'].font = Font(italic=True, color='808080')
wp.conditional_formatting.add('F5:F9', CellIsRule(operator='lessThan', formula=['0'], fill=PatternFill('solid', fgColor='FFC7CE')))
widths(wp,[34,14,14,18,16,14,9])

# ---------------- Sinking Funds (copy as-is) ----------------
s = src['Sinking Funds']; wsf = wb.create_sheet('Sinking Funds')
for row in s.iter_rows():
    for c in row:
        n = wsf.cell(c.row, c.column, c.value)
        if c.has_style: n.number_format = c.number_format
wsf['A1'].font = TITLE
hdr(wsf, 3, [wsf.cell(3,i).value for i in range(1,8)])
for r in range(4,28):
    for c in (2,6): wsf.cell(r,c).number_format = MONEY
    for c in (3,4,5): wsf.cell(r,c).number_format = 'mm/dd/yyyy'
wsf['G27'] = 'Gets whatever is left over each month (minus the cushion on Setup)'
widths(wsf,[34,12,12,12,13,14,40])

# ---------------- Month tabs ----------------
old_months = [w.title for w in src.worksheets[2:16]]
# map old Table1 rows to bill names for paid history
old_setup = src['Setup']
old_name_by_setup_row = {r: old_setup.cell(r,2).value for r in range(11,60)}
old_pay_by_setup_row = {r: old_setup.cell(r,1).value for r in range(11,60)}
rename = {'Cyprus Mortgage (A)':'Cyprus Mortgage','Sentinel (A)':'Sentinel','Protective Life - Kelly (A)':'Protective Life - Kelly','Pets Best (A)':'Pets Best','Guild Mortgage (A)':'Guild Mortgage','Grok (A)':'Grok / X Subscription','Sons of Norway (A)':'Sons of Norway','Megaplex (A)':'Megaplex','HeyGen (A)':'HeyGen','Vivint (A)':'Vivint','Fortiva (A)':'Fortiva','GoodLeap - Solar (A)':'GoodLeap - Solar','Disney+ ESPN (A)':'Disney+ ESPN','Granger Hunter (A)':'Granger Hunter','NFL (A)':'NFL','Enbridge (A)':'Enbridge Gas','HBO (A)':'HBO','Protective Life - Jason (A)':'Protective Life - Jason','Trash (A)':'Trash','T-Mobile (A)':'T-Mobile','Quantum Fiber (A)':'Quantum Fiber','Starlink (A)':'Starlink','Cyprus Truck (A)':'Cyprus Truck','Rocky Mountain (A)':'Rocky Mountain Power','MMA (A)':'MMA - Level 8','M&T (A)':'M&T','GoodLeap - Siding (A)':'GoodLeap - Siding'}
spend_old = {'Gas':'Gas','Groceries':'Groceries (at least)','Jason Pulls Off':'Cash pulled out (Jason Pulls Off)','Starbucks':'Starbucks'}
def history(month):
    """returns dict key->(paid, note) ; key = bill name or ('spend',name,pay)"""
    o = src[month]; h = {}
    for r in range(19,68):
        sr = r-8; nm = old_name_by_setup_row[sr]; pay = old_pay_by_setup_row[sr]
        f, g = o.cell(r,6).value, o.cell(r,7).value
        if f is None and g is None: continue
        if nm in spend_old: key = ('spend', spend_old[nm], pay)
        else: key = rename.get(nm, nm)
        h[key] = (f, g)
    return h

month_dates = [o_ws['B2'].value for o_ws in src.worksheets[2:16]]
SFN = 24
PATCH = []  # sinking rows 4..27
for mi, title in enumerate(old_months):
    m = wb.create_sheet(title); md = month_dates[mi]
    hist = history(title)
    # Affirm "DONE" note from old Nov tab (Guild row) -> mark the Affirm 30th row paid
    m['A1'] = f'{md:%B %Y} - Bills by Paycheck'; m['A1'].font = TITLE
    m['A2'] = 'Month Start'; m['B2'] = md; m['B2'].number_format = 'mmm yyyy'; m['B2'].font = B
    m['D2'] = "Mark the Paid? column as you go. Amounts come from the Bills tab; the 30th paycheck is last month's 30th."
    m['D2'].font = Font(italic=True, color='808080')
    # paycheck summary rows 4-9
    hdr(m, 4, ['PAYCHECK','Income ($)','Bills ($)',"Spending incl. Jason's acct ($)",'Left over ($)','Paid so far ($)','Still to pay ($)'])
    LIST0 = 22
    # build list rows first to know ranges
    rows = []  # (kind, ref)
    r = LIST0+1
    group_ranges = {}
    layout = []
    for p in PAYS:
        start = r
        layout.append(('group', p, r)); r += 1
        for b in bills:
            if b[3]==p: layout.append(('bill', b[0], r)); r += 1
        for i,(n,a) in enumerate(spending): layout.append(('spend', (i,n,p), r)); r += 1
        layout.append(('sub', p, r)); group_ranges[p] = (start+1, r-1); r += 1
        r += 1
    LISTEND = r-1
    hdr(m, LIST0, ['Paycheck','Due Day','Bill / Spending','Type','Amount ($)','Paid?','Notes'])
    m.cell(LIST0-1,1,'BILLS & SPENDING BY PAYCHECK').font = Font(bold=True, color='1F4E78', size=12)
    subrow = {}
    for kind, ref, rr in layout:
        if kind=='group':
            m.cell(rr,1,f'{ref} paycheck').font = B
            for c in range(1,8): m.cell(rr,c).fill = SUB
        elif kind=='bill':
            br = BROW[ref]
            m.cell(rr,1,f'=Bills!D{br}'); m.cell(rr,2,f'=IF(Bills!C{br}="","",Bills!C{br})'); m.cell(rr,3,f'=Bills!A{br}'); m.cell(rr,4,'Bill')
            m.cell(rr,5,f'=IF(AND(OR(Bills!H{br}="",$B$2>=Bills!H{br}),OR(Bills!I{br}="",$B$2<=Bills!I{br})),Bills!B{br},0)')
            if ref in hist:
                f,g = hist[ref]
                if f: m.cell(rr,6,f)
                if g: m.cell(rr,7,str(int(g)) if isinstance(g,float) else g)
        elif kind=='spend':
            i,n,p = ref
            m.cell(rr,1,p); m.cell(rr,3,f'=Setup!A{SPROW[i]}'); m.cell(rr,4,'Spending'); m.cell(rr,5,f'=Setup!B{SPROW[i]}')
            key = ('spend', n, p)
            if key in hist:
                f,g = hist[key]
                if f: m.cell(rr,6,f)
                if g: m.cell(rr,7,g)
            for c in range(1,6): m.cell(rr,c).font = Font(color='375623')
        elif kind=='sub':
            a,bnd = group_ranges[ref]; subrow[ref] = rr
            m.cell(rr,3,f'{ref} paycheck total').font = B
            m.cell(rr,5,f'=SUM(E{a}:E{bnd})').font = B
            for c in range(3,8): m.cell(rr,c).fill = TOT
        m.cell(rr,5).number_format = MONEY
    # Affirm DONE note in Nov 2026 (old note on Guild row)
    rowof = {ref: rr for kind, ref, rr in layout if kind=='bill'}
    for oldbill, newbill in (('Guild Mortgage','Affirm/Shop Pay - 1st pmt of month'),('ESPN','Affirm/Shop Pay - 2nd pmt of month')):
        g = m.cell(rowof[oldbill],7).value
        if g and str(g).startswith('Affirm payment'):
            m.cell(rowof[oldbill],7).value = None
            m.cell(rowof[newbill],7).value = f'{g} (your note, moved from {oldbill} row)'
            if 'DONE' in str(g): m.cell(rowof[newbill],6).value = 'Paid'
            PATCH.append((title, rowof[oldbill], rowof[newbill], m.cell(rowof[newbill],6).value, m.cell(rowof[newbill],7).value))
    rngA, rngE, rngD, rngF = f'$A${LIST0+1}:$A${LISTEND}', f'$E${LIST0+1}:$E${LISTEND}', f'$D${LIST0+1}:$D${LISTEND}', f'$F${LIST0+1}:$F${LISTEND}'
    for i,p in enumerate(PAYS):
        rr = 5+i
        m.cell(rr,1,p)
        m.cell(rr,2,f'=Setup!$B${PAYROW[p]}')
        m.cell(rr,3,f'=SUMIFS({rngE},{rngA},A{rr},{rngD},"Bill")')
        m.cell(rr,4,f'=SUMIFS({rngE},{rngA},A{rr},{rngD},"Spending")')
        m.cell(rr,5,f'=B{rr}-C{rr}-D{rr}')
        m.cell(rr,6,f'=SUMIFS({rngE},{rngA},A{rr},{rngF},"Paid")')
        m.cell(rr,7,f'=C{rr}+D{rr}-F{rr}')
    m.cell(9,1,'Total').font = B
    for c in 'BCDEFG': m[f'{c}9'] = f'=SUM({c}5:{c}8)'; m[f'{c}9'].font = B; m[f'{c}9'].fill = TOT
    for rr in range(5,10):
        for c in range(2,8): m.cell(rr,c).number_format = MONEY
    m.conditional_formatting.add('E5:E9', CellIsRule(operator='lessThan', formula=['0'], fill=PatternFill('solid', fgColor='FFC7CE')))
    # month summary rows 11-19
    SF0 = LISTEND + 3   # sinking header row
    S1, SL = SF0+1, SF0+SFN   # 24 rows (Sinking Funds rows 4..27); last = Savings
    STOT = SL+1
    hdr(m, 11, ['MONTH SUMMARY','Amount ($)'])
    summ = [
     ('Total income','=B9'),
     ('Bills','=C9'),
     ("Per-paycheck spending (gas, groceries, cash, Starbucks + Jason's account)",'=D9'),
     ('Left over after bills & spending','=E9'),
     ('Sinking fund goals (this month)', f'=SUM(C{S1}:C{SL-1})'),
     ('Moved to Savings fund', f'=C{SL}'),
     ('Cushion left in checking', '=B15-B16-B17'),
     ('Irregular payments due (paid from sinking funds)', f'=D{STOT}'),
    ]
    for i,(lab,f) in enumerate(summ):
        rr = 12+i; m.cell(rr,1,lab); m.cell(rr,2,f).number_format = MONEY
    m['A18'].font = B; m['B18'].font = B; m['B18'].fill = TOT
    m.conditional_formatting.add('B18', CellIsRule(operator='lessThan', formula=['0'], fill=PatternFill('solid', fgColor='FFC7CE')))
    m['C15'] = 'If this goes negative, sinking fund goals are more than what is left over.'; m['C15'].font = Font(italic=True, color='808080')
    # general savings (keep from original)
    m['D12'] = 'General Savings - Opening'; m['D13'] = 'General Savings - Added'; m['D14'] = 'General Savings - Ending'
    m['E12'] = '=Setup!$B$21' if mi==0 else f"='{old_months[mi-1]}'!E14"
    m['E13'] = '=Setup!$B$22'; m['E14'] = '=E12+E13'
    for c in ('E12','E13','E14'): m[c].number_format = MONEY
    # sinking funds section
    m.cell(SF0-1,1,'SINKING FUNDS / IRREGULAR EXPENSES').font = Font(bold=True, color='1F4E78', size=12)
    hdr(m, SF0, ['Fund / Goal','Beginning Balance ($)','This Month Transfer ($)','Payment / Use ($)','Ending Balance ($)','Due Date','Notes'])
    prev = old_months[mi-1] if mi else None
    for k in range(SFN):
        sr = 4+k; rr = S1+k
        m.cell(rr,1,f"='Sinking Funds'!A{sr}")
        m.cell(rr,2, 0 if mi==0 else f"='{prev}'!E{rr}")
        if sr == 27:
            m.cell(rr,3,f'=MAX(0,$B$15-SUM(C{S1}:C{SL-1})-Setup!$B$23)')
            m.cell(rr,4,0)
        else:
            m.cell(rr,3,f"=IF(AND($B$2>=DATE(YEAR('Sinking Funds'!D{sr}),MONTH('Sinking Funds'!D{sr}),1),$B$2<=DATE(YEAR('Sinking Funds'!E{sr}),MONTH('Sinking Funds'!E{sr}),1)),'Sinking Funds'!F{sr},0)")
            m.cell(rr,4,f"=IF(AND('Sinking Funds'!C{sr}>=$B$2,'Sinking Funds'!C{sr}<=EOMONTH($B$2,0)),'Sinking Funds'!B{sr},0)")
            m.cell(rr,6,f"='Sinking Funds'!C{sr}").number_format = 'mm/dd/yyyy'
            m.cell(rr,7,f"=IF('Sinking Funds'!G{sr}=\"\",\"\",'Sinking Funds'!G{sr})")
        m.cell(rr,5,f'=B{rr}+C{rr}-D{rr}')
        for c in range(2,6): m.cell(rr,c).number_format = MONEY
    m.cell(STOT,1,'TOTALS').font = B
    for c in 'BCDE': m[f'{c}{STOT}'] = f'=SUM({c}{S1}:{c}{SL})'; m[f'{c}{STOT}'].number_format = MONEY; m[f'{c}{STOT}'].font = B; m[f'{c}{STOT}'].fill = TOT
    m.cell(STOT+2,1,'Irregular payments are shown when due but are NOT taken out of the monthly cash flow again - that money was already set aside in the sinking funds.').font = Font(italic=True, color='808080')
    dvp = DataValidation(type='list', formula1='"Paid,Partial,Skipped"', allow_blank=True); m.add_data_validation(dvp); dvp.add(f'F{LIST0+1}:F{LISTEND}')
    m.conditional_formatting.add(f'A{LIST0+1}:G{LISTEND}', FormulaRule(formula=[f'$F{LIST0+1}="Paid"'], font=Font(color='808080'), fill=PatternFill('solid', fgColor='E2EFDA')))
    widths(m,[44,14,30,14,14,15,48])
    m.freeze_panes = 'A5'
    if mi == 0: META = dict(S1=S1, SL=SL, STOT=STOT)

# ---------------- Overview ----------------
wo = wb.create_sheet('Overview')
wo['A1'] = 'Overview - Oct 2026 to Nov 2027'; wo['A1'].font = TITLE
hdr(wo, 3, ['Month','Income ($)','Bills ($)',"Spending incl. Jason's acct ($)",'Left over ($)','Sinking goals ($)','To Savings ($)','Cushion ($)','Irregular due ($)','Sinking balance end ($)'])
STOT = META['STOT']
for i,t in enumerate(old_months):
    r = 4+i; q = f"'{t}'!"
    vals = [f'={q}B2', f'={q}B12', f'={q}B13', f'={q}B14', f'={q}B15', f'={q}B16', f'={q}B17', f'={q}B18', f'={q}B19', f'={q}E{STOT}']
    for c,v in enumerate(vals): wo.cell(r,c+1,v).number_format = MONEY if c else 'mmm yyyy'
last = 4+len(old_months)-1
wo.cell(last+1,1,'Total').font = B
for c in range(2,10): 
    cl = L(c); wo[f'{cl}{last+1}'] = f'=SUM({cl}4:{cl}{last})'; wo[f'{cl}{last+1}'].number_format = MONEY; wo[f'{cl}{last+1}'].font = B; wo[f'{cl}{last+1}'].fill = TOT
wo.conditional_formatting.add(f'H4:H{last}', CellIsRule(operator='lessThan', formula=['0'], fill=PatternFill('solid', fgColor='FFC7CE')))
k = last+4
hdr(wo, k, ['KEY PLAN TARGETS','Amount'])
targets = [('Starting General Savings','=Setup!B21'),('Sinking Funds goals total',"='Sinking Funds'!B28"),('Per-paycheck spending incl. Jason transfer','=Setup!B17'),('Monthly spending incl. Jason transfer (4 paychecks)','=Setup!B18'),("Jason's spending account per month",'=Setup!B16*4'),('Mexico Trip Paid By',"='Sinking Funds'!C7"),('Mexico Trip Cost',"='Sinking Funds'!B7"),('Mexico Spending Fund',"='Sinking Funds'!B26")]
for i,(a,f) in enumerate(targets):
    wo.cell(k+1+i,1,a); c = wo.cell(k+1+i,2,f); c.number_format = 'mm/dd/yyyy' if 'By' in a else MONEY
widths(wo,[44,13,13,13,13,15,14,13,15,19])
wo.freeze_panes = 'B4'

# ---------------- Changes / Review ----------------
wr = wb.create_sheet('What Changed')
wr['A1'] = 'What changed in this version (Nov 2, 2026)'; wr['A1'].font = TITLE
notes = [
 'Your original file is untouched. This is a new copy.',
 'Bills tab = one master list (bill, amount, due day, paycheck, autopay, flag, notes). Edit bills only there.',
 'Gas $60, Groceries $150, Cash $100 (your "Jason Pulls Off" line) and Starbucks $25 = $335 per paycheck, in one block on Setup.',
 "Your $2,000 'Living Money' is now its own line: Transfer to Jason's spending account. Your old sheet split it $500 per paycheck ($2,000/month) - change it on Setup if you move a different amount.",
 'Every month tab is grouped by paycheck with a subtotal, a Paid? dropdown, and a summary at the top (income, bills, spending, left over).',
 'Your Paid marks and notes from Oct and Nov 2026 were carried over. Your Nov note "Affirm payment $105.06 - DONE" is now on its own Affirm/Shop Pay row.',
 'Sinking Funds tab is unchanged. Each month still sweeps whatever is left (minus a $100 cushion) into Savings, like before.',
 'See the Flag column on the Bills tab for every correction (CHANGED), new bill (NEW) and item to check (REVIEW / CONFIRM).',
]
for i,n in enumerate(notes): wr.cell(3+i,1,f'- {n}')
wr.column_dimensions['A'].width = 140

wb.move_sheet('What Changed', offset=-(len(wb.sheetnames)-1))
wb.save('/workspace/bills/bills_tracker_reworked.xlsx')
print('saved', wb.sheetnames); print(PATCH)
