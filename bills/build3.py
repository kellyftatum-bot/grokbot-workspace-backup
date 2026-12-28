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
OCT = D(2026,10,1)
SETASIDE = 'Pay early from the {p} paycheck (autopay still pulls on the {d} - keep the money aside)'
bills = [
 # 30th paycheck (prior month's 30th funds early-month bills)
 ('Cyprus Mortgage',945.94,1,'30th','Yes','Monthly','Housing',None,None,'',''),
 ('Sentinel',34.54,1,'30th','Yes','Monthly','Insurance',None,None,'CHANGED','Was $35.54; actual autopay is $34.54'),
 ('Protective Life - Kelly',62.86,1,'30th','Yes','Monthly','Insurance',None,None,'',''),
 ('Peacock TV',3.22,1,'30th','Yes (card)','Monthly','Streaming',NOV,None,'NEW','Was missing from sheet'),
 ('Affirm/Shop Pay - 1st pmt of month',105.06,3,'30th','Yes','Every 2 weeks (temporary)','Buy now pay later',NOV,DEC,'NEW','Comfrt $52.29 (Nov 5, Dec 3) + Affirm Amazon $52.77 - same $105.06 you noted. Ends Dec; confirm Affirm dates in app'),
 ('Pets Best',40.53,4,'30th','Yes','Monthly','Pets',None,None,'',''),
 ('Guild Mortgage',1691.06,6,'30th','Yes','Monthly','Housing',None,None,'NOTE','Too big for the $1,600 5th paycheck, so it stays on the 30th paycheck (as in your old sheet). '+SETASIDE.format(p='30th',d='6th')),
 # 5th paycheck
 ('Megaplex',35,5,'5th','Yes','Monthly','Entertainment',None,None,'',''),
 ('Testosterone',0,5,'5th','No','Monthly','Health',None,None,'CONFIRM','Amount blank in your sheet - fill in'),
 ('HBO',19.87,6,'5th','Yes','Monthly','Streaming',None,None,'',''),
 ('Sons of Norway',32.55,8,'5th','Yes','Monthly','Insurance',None,None,'CONFIRM','Rocket Money shows it coming out on the 1st, not the 8th - if so it must move to the 30th paycheck'),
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
 ('Affirm/Shop Pay - 2nd pmt of month',105.06,17,'15th','Yes','Every 2 weeks (temporary)','Buy now pay later',NOV,DEC,'NEW','Comfrt $52.29 (Nov 19, Dec 17) + Affirm Amazon $52.77. Ends Dec; confirm Affirm dates in app'),
 ('Starlink',10,18,'15th','Yes','Monthly','Internet',None,None,'',''),
 ('Service Financial',177,20,'15th','No','Monthly','Loan',None,None,'',''),
 ('Chicken Feed',100,20,'15th','No','Monthly','Household',None,None,'',''),
 ('GoodLeap - Siding',120.05,21,'15th','Yes','Monthly','Loan',None,None,'MOVED','Moved from the 20th to the 15th paycheck to keep the $1,600 20th paycheck positive. '+SETASIDE.format(p='15th',d='21st')),
 ('T-Mobile',198,21,'15th','Yes','Monthly','Phone',None,OCT,'ENDED','Gone - you switched to AT&T. Ends after Oct 2026 (Oct stays in your history)'),
 ('T-Mobile final bill (confirm)',0,21,'15th','Yes','One time','Phone',NOV,NOV,'CONFIRM','If T-Mobile sends one last bill around Nov 21, put the amount here (left at $0)'),
 ('MMA - Level 8',216.80,23,'15th','Yes','Every 4 weeks','Kids activity',None,None,'CHANGED','Was $217. Bills every 4 weeks (13x/yr) - one month a year has 2 charges (that month the 15th paycheck has ~$217 less left)'),
 ('M&T',437.13,25,'15th','Yes','Monthly','Loan',None,None,'MOVED','Due the 25th (was 24th). Moved from the 20th to the 15th paycheck - it was the biggest bill on the $1,600 20th paycheck. '+SETASIDE.format(p='15th',d='25th')),
 ('Trash',37,29,'15th','Yes','Monthly','Utilities',None,None,'',''),
 # 20th paycheck
 ('AT&T Wireless - first bill',447.79,22,'20th','Yes','One time','Phone',NOV,NOV,'NEW','First bill (estimate) due Nov 22'),
 ('AT&T Wireless',307.24,22,'20th','Yes','Monthly','Phone',DEC,None,'NEW','~$307.24/mo from Dec 22 (includes Galaxy S26+ installment)'),
 ('Amazon Digital Services',23.63,27,'20th','Yes (card)','Monthly','Streaming',NOV,None,'NEW','Was missing; went up from $12.88 to $23.63 - check which service'),
 ('Intellipop',0,None,'20th','TBD','Monthly','TBD',NOV,None,'CONFIRM','You signed up - amount/due date TBD'),
 ('UTOPIA Fiber (internet)',0,None,'20th','TBD','Monthly','Internet',NOV,None,'CONFIRM','You signed up - amount/due date TBD. Will it replace Quantum Fiber?'),
]
# Oct 2026 history uses the old paycheck grouping
OLDPAY = {b[0]: b[3] for b in bills}
OLDPAY.update({'GoodLeap - Siding':'20th','M&T':'20th'})
def ordinal(n):
    return f"{n}{'th' if 11<=n%100<=13 else {1:'st',2:'nd',3:'rd'}.get(n%10,'th')}"
def howto(b):
    name,amt,due,pay,auto,freq,cat,st,en,flag,note = b
    if due is None: return 'Amount and due date still to confirm'
    if 'early' in note: return SETASIDE.format(p=pay, d=ordinal(due))
    if str(auto).startswith('Yes'): return f'Autopay pulls on the {ordinal(due)} - keep it in checking until then'
    if auto == 'No': return f'Pay it yourself by the {ordinal(due)}'
    return f'Due the {ordinal(due)}'
spending = [('Gas',60),('Groceries (at least)',150),('Cash pulled out (Jason Pulls Off)',100),('Starbucks',25),("Transfer to Jason's spending account",500)]

wb = openpyxl.Workbook(); wb.remove(wb.active)
HDR = PatternFill('solid', fgColor='1F4E78'); WH = Font(bold=True, color='FFFFFF')
SUB = PatternFill('solid', fgColor='DDEBF7'); TOT = PatternFill('solid', fgColor='FFF2CC')
FLAGFILL = {'CHANGED':'FCE4D6','NEW':'E2EFDA','REVIEW':'FFC7CE','CONFIRM':'FFEB9C','NOTE':'EDEDED','MOVED':'BDD7EE','ENDED':'D9D9D9'}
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
ws['A2'] = 'Yellow cells are inputs. Change a number here and every month tab, the Pay Plan and the Overview update.'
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
wsb['A2'] = 'Start/End month: leave blank for ongoing bills. Temporary bills (Affirm, first AT&T bill) only show up in the months between Start and End. Pay From = the paycheck that pays the bill (chosen so every paycheck keeps money left over, not just by due date). Flags: CHANGED = fixed, NEW = added, MOVED = moved to a different paycheck, ENDED = no longer billed, REVIEW / CONFIRM = please check.'
wsb['A2'].alignment = Alignment(wrap_text=True); wsb.row_dimensions[2].height = 30
cols = ['Bill','Amount ($)','Due Day','Pay From (paycheck)','Autopay','Frequency','Category','Start Month','End Month','Flag','Notes / what changed','On payday']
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
    wsb.cell(r,12,howto(b)).alignment = Alignment(wrap_text=True, vertical='top'); wsb.cell(r,12).border = BOX
    if flag == 'ENDED':
        for c in range(1,12): wsb.cell(r,c).font = Font(color='808080', strike=(c==1))
NB = len(bills); BLAST = 4+NB
tr = BLAST+2
wsb.cell(tr,1,'Total regular monthly bills (ongoing, no end date)').font = B
TOTROW = tr
wsb.cell(tr,2,f'=SUMIFS(B5:B{BLAST},I5:I{BLAST},"")').number_format = MONEY
wsb.cell(tr+1,1,'Temporary bills (Nov-Dec 2026 only)').font = B
wsb.cell(tr+1,2,f'=SUMIFS(B5:B{BLAST},I5:I{BLAST},">="&DATE(2026,11,1))').number_format = MONEY
for r in (tr,tr+1): wsb.cell(r,2).font = B; wsb.cell(r,2).fill = TOT
dv = DataValidation(type='list', formula1='"30th,5th,15th,20th"', allow_blank=True); wsb.add_data_validation(dv); dv.add(f'D5:D{BLAST+20}')
widths(wsb,[36,12,9,12,11,22,17,12,12,10,70,48])
wsb.freeze_panes = 'B5'
wsb.auto_filter.ref = f'A4:L{BLAST}'

# ---------------- Pay Plan ----------------
wp = wb.create_sheet('Pay Plan')
wp['A1'] = 'Pay Plan - what to do on each payday'; wp['A1'].font = TITLE
wp['A2'] = 'Plan month:'; wp['B2'] = NOV; wp['B2'].number_format='mmm yyyy'; wp['B2'].fill = INPUT; wp['B2'].font = B
wp['C2'] = '<- type any month (e.g. 12/1/2026) to see that month'
wp['A3'] = 'Bills are spread so every paycheck pays its bills on time AND keeps money left over. The 30th paycheck is the one that arrives at the end of the month before.'
wp['A3'].font = Font(italic=True, color='808080')
hdr(wp, 5, ['Paycheck','Income ($)','Bills ($)',"Spending + Jason's acct ($)",'Left over ($)','To sinking funds / savings ($)','Keep as cushion ($)'])
bl = f'Bills!$B$5:$B${BLAST}'; bp = f'Bills!$D$5:$D${BLAST}'; bs = f'Bills!$H$5:$H${BLAST}'; be = f'Bills!$I$5:$I${BLAST}'
def active_sum(pay_ref, month_ref):
    return (f'SUMPRODUCT(({bp}={pay_ref})*(({bs}="")+({bs}<={month_ref})>0)*(({be}="")+({be}>={month_ref})>0)*{bl})')
for i,p in enumerate(PAYS):
    r = 6+i
    wp.cell(r,1,p)
    wp.cell(r,2,f'=Setup!$B${PAYROW[p]}')
    wp.cell(r,3,'='+active_sum(f'$A{r}','$B$2'))
    wp.cell(r,4,'=Setup!$B$17')
    wp.cell(r,5,f'=B{r}-C{r}-D{r}')
    wp.cell(r,7,'=Setup!$B$23/4')
    wp.cell(r,6,f'=E{r}-G{r}')
wp.cell(10,1,'Month total').font = B
for c in 'BCDEFG': wp[f'{c}10'] = f'=SUM({c}6:{c}9)'; wp[f'{c}10'].font = B; wp[f'{c}10'].fill = TOT
for r in range(6,11):
    for c in range(2,8): wp.cell(r,c).number_format = MONEY
wp.conditional_formatting.add('E6:F10', CellIsRule(operator='lessThan', formula=['0'], fill=PatternFill('solid', fgColor='FFC7CE')))
wp['A11'] = "'To sinking funds / savings' = left over minus a share of the $100 monthly cushion (Setup). The month tabs use this money for your sinking fund goals first, then Savings."
wp['A11'].font = Font(italic=True, color='808080')
arrive = {'30th':'arrives the 30th of the month before','5th':'arrives the 5th','15th':'arrives the 15th','20th':'arrives the 20th'}
r = 13
PPSEC = {}
for i,p in enumerate(PAYS):
    wp.cell(r,1,f'=UPPER("{p} paycheck - ")&TEXT(Setup!$B${PAYROW[p]},"$#,##0")&" - {arrive[p]}"').font = Font(bold=True, color='FFFFFF')
    for c in range(1,5): wp.cell(r,c).fill = HDR
    r += 1
    hdr(wp, r, ['Bill','Due','Amount ($)','What to do'])
    for c in range(1,5): wp.cell(r,c).fill = PatternFill('solid', fgColor='5B9BD5')
    r += 1; first = r
    for bb in bills:
        if bb[3] != p or bb[9] == 'ENDED': continue
        br = BROW[bb[0]]
        wp.cell(r,1,f'=Bills!A{br}')
        wp.cell(r,2,f'=IF(Bills!C{br}="","TBD",Bills!C{br})')
        wp.cell(r,3,f'=IF(AND(OR(Bills!H{br}="",$B$2>=Bills!H{br}),OR(Bills!I{br}="",$B$2<=Bills!I{br})),Bills!B{br},0)').number_format = MONEY
        wp.cell(r,4,f'=IF(AND(Bills!B{br}>0,C{r}=0),"(not billed this month)",Bills!L{br})')
        wp.cell(r,4).alignment = Alignment(wrap_text=True)
        r += 1
    last = r-1
    wp.cell(r,1,'Bills total').font = B; wp.cell(r,3,f'=SUM(C{first}:C{last})'); tb = r; r += 1
    wp.cell(r,1,'Gas, groceries, cash, Starbucks'); wp.cell(r,3,'=SUM(Setup!$B$12:$B$15)'); wp.cell(r,4,'Gas $60, groceries $150, cash $100, Starbucks $25'); r += 1
    wp.cell(r,1,"Transfer to Jason's spending account"); wp.cell(r,3,'=Setup!$B$16'); r += 1
    wp.cell(r,1,'LEFT OVER').font = B; wp.cell(r,3,f'=Setup!$B${PAYROW[p]}-C{tb}-C{tb+1}-C{tb+2}').font = B
    for c in range(1,5): wp.cell(r,c).fill = TOT
    wp.conditional_formatting.add(f'C{r}', CellIsRule(operator='lessThan', formula=['0'], fill=PatternFill('solid', fgColor='FFC7CE')))
    lo = r; r += 1
    wp.cell(r,1,'Move to sinking funds / savings'); wp.cell(r,3,f'=C{lo}-Setup!$B$23/4'); wp.cell(r,4,'Keep the rest (about $25) as cushion')
    for rr in range(tb, r+1): wp.cell(rr,3).number_format = MONEY
    PPSEC[p] = (first,last,lo)
    r += 2
wp['A'+str(r)] = 'If you change which paycheck pays a bill (Bills tab, Pay From column), the totals at the top update right away; the lists below keep the planned grouping.'
wp['A'+str(r)].font = Font(italic=True, color='808080')
widths(wp,[40,12,16,30,16,18,14])
wp.column_dimensions['D'].width = 58
wp.freeze_panes = 'A6'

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
    hdr(m, 4, ['PAYCHECK','Income ($)','Bills ($)',"Spending incl. Jason's acct ($)",'Left over ($)','Paid so far ($)','Still to pay ($)','For sinking funds / savings ($)'])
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
            bpay = OLDPAY[b[0]] if mi==0 else b[3]
            if b[7] and md < b[7]: continue
            if b[8] and md > b[8]: continue
            if bpay==p: layout.append(('bill', b[0], r)); r += 1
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
            m.cell(rr,1, OLDPAY[ref] if mi==0 else f'=Bills!D{br}'); m.cell(rr,2,f'=IF(Bills!C{br}="","",Bills!C{br})'); m.cell(rr,3,f'=Bills!A{br}'); m.cell(rr,4,'Bill')
            m.cell(rr,5,f'=IF(AND(OR(Bills!H{br}="",$B$2>=Bills!H{br}),OR(Bills!I{br}="",$B$2<=Bills!I{br})),Bills!B{br},0)')
            if ref in hist:
                f,g = hist[ref]
                if f: m.cell(rr,6,f)
                if g: m.cell(rr,7,str(int(g)) if isinstance(g,float) else g)
        elif kind=='spend':
            i,n,p = ref
            m.cell(rr,1,p); m.cell(rr,3,f'=Setup!A{SPROW[i]}'); m.cell(rr,4,'Spending'); m.cell(rr,5,f'=Setup!B{SPROW[i]}')
            key = ('spend', n, p)
            if (title, n, p) == ('Nov 2026', "Transfer to Jason's spending account", '30th'): m.cell(rr,6,'Paid')  # marked in the Google Sheet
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
        g = m.cell(rowof[oldbill],7).value if oldbill in rowof else None
        if g and str(g).startswith('Affirm payment') and newbill in rowof:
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
        m.cell(rr,8,f'=E{rr}-Setup!$B$23/4')
    m.cell(9,1,'Total').font = B
    for c in 'BCDEFGH': m[f'{c}9'] = f'=SUM({c}5:{c}8)'; m[f'{c}9'].font = B; m[f'{c}9'].fill = TOT
    for rr in range(5,10):
        for c in range(2,9): m.cell(rr,c).number_format = MONEY
    m.conditional_formatting.add('E5:E9', CellIsRule(operator='lessThan', formula=['0'], fill=PatternFill('solid', fgColor='FFC7CE')))
    # month summary rows 11-19
    SF0 = LIST0 + 4*8 + NB + 3   # fixed sinking header row (same on every month tab)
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
     ('Sinking goals NOT covered this month (shortfall)', '=MAX(0,B16-(B15-Setup!$B$23))'),
    ]
    for i,(lab,f) in enumerate(summ):
        rr = 12+i; m.cell(rr,1,lab); m.cell(rr,2,f).number_format = MONEY
    m['A18'].font = B; m['B18'].font = B; m['B18'].fill = TOT
    m.conditional_formatting.add('B18', CellIsRule(operator='lessThan', formula=['0'], fill=PatternFill('solid', fgColor='FFC7CE')))
    m['A20'].font = Font(bold=True, color='C00000')
    m.conditional_formatting.add('B20', CellIsRule(operator='greaterThan', formula=['0'], fill=PatternFill('solid', fgColor='FFC7CE')))
    m['C20'] = '=IF(B20>0,"Left over is not enough for every goal this month - see Overview for which goals fall behind","All sinking goals covered")'
    m['C20'].font = Font(italic=True, color='808080')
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
    widths(m,[46,14,30,14,14,15,48,16])
    m.freeze_panes = 'A5'
    if mi == 0: META = dict(S1=S1, SL=SL, STOT=STOT)

# ---------------- Overview ----------------
wo = wb.create_sheet('Overview')
wo['A1'] = 'Overview - Oct 2026 to Nov 2027'; wo['A1'].font = TITLE
hdr(wo, 3, ['Month','Income ($)','Bills ($)',"Spending incl. Jason's acct ($)",'Left over ($)','Sinking goals ($)','To Savings ($)','Cushion ($)','Irregular due ($)','Sinking balance end ($)','Sinking goals short ($)'])
STOT = META['STOT']
for i,t in enumerate(old_months):
    r = 4+i; q = f"'{t}'!"
    vals = [f'={q}B2', f'={q}B12', f'={q}B13', f'={q}B14', f'={q}B15', f'={q}B16', f'={q}B17', f'={q}B18', f'={q}B19', f'={q}E{STOT}', f'={q}B20']
    for c,v in enumerate(vals): wo.cell(r,c+1,v).number_format = MONEY if c else 'mmm yyyy'
last = 4+len(old_months)-1
wo.cell(last+1,1,'Total').font = B
for c in list(range(2,10))+[11]: 
    cl = L(c); wo[f'{cl}{last+1}'] = f'=SUM({cl}4:{cl}{last})'; wo[f'{cl}{last+1}'].number_format = MONEY; wo[f'{cl}{last+1}'].font = B; wo[f'{cl}{last+1}'].fill = TOT
wo.conditional_formatting.add(f'K4:K{last}', CellIsRule(operator='greaterThan', formula=['0'], fill=PatternFill('solid', fgColor='FFC7CE')))
wo.conditional_formatting.add(f'H4:H{last}', CellIsRule(operator='lessThan', formula=['0'], fill=PatternFill('solid', fgColor='FFC7CE')))
k = last+4
hdr(wo, k, ['KEY PLAN TARGETS','Amount'])
targets = [('Starting General Savings','=Setup!B21'),('Sinking Funds goals total',"='Sinking Funds'!B28"),('Per-paycheck spending incl. Jason transfer','=Setup!B17'),('Monthly spending incl. Jason transfer (4 paychecks)','=Setup!B18'),("Jason's spending account per month",'=Setup!B16*4'),('Mexico Trip Paid By',"='Sinking Funds'!C7"),('Mexico Trip Cost',"='Sinking Funds'!B7"),('Mexico Spending Fund',"='Sinking Funds'!B26")]
for i,(a,f) in enumerate(targets):
    wo.cell(k+1+i,1,a); c = wo.cell(k+1+i,2,f); c.number_format = 'mm/dd/yyyy' if 'By' in a else MONEY
import json, os
risk = json.load(open('/workspace/bills/risk.json')) if os.path.exists('/workspace/bills/risk.json') else []
rk = k+len(targets)+2
hdr(wo, rk, ['SINKING FUND CHECK (goals that fall behind)','Short by ($)'])
for i,(a,v) in enumerate(risk):
    wo.cell(rk+1+i,1,a); c = wo.cell(rk+1+i,2,v)
    if isinstance(v,(int,float)): c.number_format = MONEY
wo.cell(rk+2+len(risk),1,'Your goals are unchanged. Shortfalls assume left-over money goes to the goals due soonest first.').font = Font(italic=True, color='808080')
widths(wo,[52,13,13,13,13,15,14,13,15,19,15])
wo.freeze_panes = 'B4'

# ---------------- Changes / Review ----------------
wr = wb.create_sheet('What Changed')
wr['A1'] = 'What changed in this version (Nov 2, 2026)'; wr['A1'].font = TITLE
notes = [
 'Your original file is untouched. This is a separate copy.',
 'NEW - Pay Plan tab: pick a month and see, for each paycheck, which bills to pay, the total, and what is left over. This is the tab to look at on payday.',
 'Bills are now arranged to leave money on every paycheck, not just by due date. Each bill is paid from a paycheck that arrives on or before its due date (never more than ~30 days early).',
 'MOVED: M&T ($437.13, due 25th) and GoodLeap - Siding ($120.05, due 21st) now come out of the 15th paycheck instead of the 20th. The $1,600 20th paycheck was short every month; now it has money left.',
 'These are autopay, so nothing changes with the companies - they still pull on the 21st and 25th. Just keep that money aside from the 15th paycheck.',
 'Guild Mortgage (due the 6th) stays on the 30th paycheck - it is too big for the $1,600 5th paycheck. Keep it aside until it pulls on the 6th.',
 'T-Mobile is gone: removed from Nov 2026 on. Oct 2026 still shows it as paid. A $0 "T-Mobile final bill (confirm)" line is on Nov 21 in case a last bill shows up.',
 "Jason's spending account stays at $500 every paycheck ($2,000/month). Cash $100 = your old 'Jason Pulls Off' line.",
 'Month tabs: new column "For sinking funds / savings" per paycheck, and a new line "Sinking goals NOT covered" (red when the left over cannot cover every goal). Overview shows the same by month and which goals fall behind.',
 'Sinking Funds goals are unchanged, and the $100 cushion logic is the same: what is left after goals and the cushion goes to Savings.',
 'Your Paid marks and notes from Oct and Nov 2026 were kept. Flags on the Bills tab: CHANGED, NEW, MOVED, ENDED, REVIEW / CONFIRM.',
]
for i,n in enumerate(notes): wr.cell(3+i,1,f'- {n}')
wr.column_dimensions['A'].width = 140

wb.move_sheet('What Changed', offset=-(len(wb.sheetnames)-1))
wb.save('/workspace/bills/bills_tracker_reworked.xlsx')
print('saved', wb.sheetnames); print(PATCH)
