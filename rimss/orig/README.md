# Odin – RIMSS invoice robot

Each weekday at 8:30 AM this pulls the previous business day's Sandy invoices out of RIMSS as PDFs,
so the email step (Odin, from kelly@bec1.com) can send them. **This folder only creates PDFs and a list. Nothing here sends email.**

## What it does (same steps as Kelly's recording)
1. Shows a 30-second warning window ("Start now / Wait 15 min / Skip today").
2. RIMSS: **Customer Sales Report** tab (it opens it from Reports > Customers if needed), Period = Custom,
   From/To = the invoice date, then **Fetch**.
3. Clears any saved grid filter, then reads every row. First it tries the report's **Print > Export To > CSV**;
   if that fails it reads the grid with Windows OCR.
4. Kelly's rules, applied in code: Location = **Sandy**, **Amount Account > 0** (charged on account),
   Doc Type begins with **Invoice**, and **government customers skipped** (GOVERNMENT, GSA). STATE CONTRACT customers are
   skipped and flagged until Kelly confirms how to treat them.
5. For each invoice: filters the grid to that Invoice #, double-clicks it, **checks the Invoice # on the tab**,
   reads the name, then opens the **Customer Master** sub-tab and reads Customer Ref ID and email.
   Then it goes back to General, **Print > Document > "No"** (the preview, never paper), **Export To > PDF File > OK**,
   and saves `<Customer> SLC-<invoice#>.pdf`. It answers **No** to "open this file?", closes the preview, and closes the invoice tab
   (answering **No** if RIMSS asks to save anything).
6. Checks each PDF: Windows renders page 1 and OCRs it to confirm the invoice number is on it.
7. Writes `manifest.csv` and `_run_status.json` in the day's folder, then a "Done" notification.

Output: `C:\Users\Kelly\OneDrive\Grok Bot\Invoices\YYYY-MM-DD\` (the **invoice** date, not the run date).

manifest.csv columns: InvoiceDate, InvoiceNumber, DocNumber, Customer, CustomerCode, CustomerType, Email, EmailSource,
PdfPath, Skipped (`N`, `Y - reason`, `ERROR - reason`, or `DRYRUN`), AmountAccount, Verified (PDF checked Y/N), Notes.

## Which date
The previous business day. Mondays pull Friday. After a holiday, the next business day covers the last business day before it
(for example, Tuesday after Labor Day pulls Friday). The script doesn't run on weekends or these holidays (weekend holidays move to Fri/Mon):
New Year's Day, Memorial Day, Independence Day, Labor Day, Thanksgiving, Christmas Day. You can edit the list in `config.json`
(MLK, Presidents, Juneteenth, Pioneer Day, Columbus, Veterans, day after Thanksgiving, and Christmas Eve are available).

## Safety rails
* **Pre-flight:** exits without doing anything if the PC is locked, RIMSS isn't logged in, or a RIMSS dialog is already open.
  If RIMSS is closed it starts it from the Start-menu shortcut and waits for login.
* Every click is checked first: the target text must be found on screen, and the click must land on a RIMSS window.
  Typing is refused unless RIMSS is in front.
* **If the mouse or keyboard is touched while it runs, it stops right away.** It closes only the popups it opened and logs why.
* It never clicks Save, Send Email, or Email Invoices, and never answers "Yes" to Print Now.
* On any error it saves a screenshot to `logs\screenshots`, closes the windows it opened (newest first), records the
  error in the manifest, and moves to the next invoice. Two failures in a row stop the run.
* It's safe to re-run: invoices already exported (PDF exists) are skipped. Use `-InvoiceDate` to redo a missed day.

## Commands (PowerShell, in this folder)
```
powershell -ExecutionPolicy Bypass -File .\Export-RimssInvoices.ps1 -PreflightOnly             # checks only, no clicks
powershell -ExecutionPolicy Bypass -File .\Export-RimssInvoices.ps1 -DryRun -MaxInvoices 2     # reads, no PDFs
powershell -ExecutionPolicy Bypass -File .\Export-RimssInvoices.ps1 -MaxInvoices 1             # one real PDF
powershell -ExecutionPolicy Bypass -File .\Export-RimssInvoices.ps1 -InvoiceDate 2026-10-07    # a specific day
powershell -ExecutionPolicy Bypass -File .\Install-Schedule.ps1            # preview the scheduled task
powershell -ExecutionPolicy Bypass -File .\Install-Schedule.ps1 -Install   # create it (after the supervised test)
```
Exit codes: 0 ok/nothing to do, 1 failed, 2 finished with some invoice errors, 3 already running, 4 stopped because the mouse/keyboard was used,
10 PC locked, 11 RIMSS closed/couldn't start, 12 RIMSS not logged in, 13 a RIMSS dialog was already open.

## Files
* `Export-RimssInvoices.ps1`: the robot
* `RimssLib.ps1`: helpers (window handles, OCR, PDF check, mouse/keyboard, business days)
* `Install-Schedule.ps1`: creates the "Odin RIMSS Invoices" task (weekdays 8:30, plus a catch-up run when Kelly unlocks the PC)
* `config.json`: settings and rules
* `logs\`: one log per run, plus `logs\screenshots\` on problems
* `status\last_run.json`: summary of the latest run (read by Odin's email step)
* `work\`: grid exports and row lists
* `calibration\`: screen/OCR calibration notes and samples

Built only from parts of Windows already on the PC (PowerShell 5.1, .NET, Windows OCR, Windows PDF renderer). Nothing was installed.
## 10/9/2026 update - multiple monitors
If RIMSS is on the second monitor (or minimized/restored), the robot moves it to the primary monitor maximized for the run and puts it back exactly where it was afterwards (also after errors/aborts). The Reports menu is found by reading RIMSS's own menu-bar strip. Check without clicking: `Export-RimssInvoices.ps1 -PreflightMoveCheck` (moves the window, reports, moves it back). Backups of the 10/8 versions: `work\*.bak_20261009.ps1`.


## 10/9/2026 - complete row reading (fix for missed SLC-1050146)
* Before reading rows the robot now sets grid filters Location = Sandy and Amount Account >= $0.01 (no upper cap), so the list
  normally fits on one screen. The filter is verified from the filter-panel text and the visible rows; if it can't be verified it
  is removed and the full list is read instead (config `UseAmountGridFilter`, default true). Code rule is now `>=` MinAmountAccount.
* Safety net: if the list is taller than the screen, the grid is scrolled (WM_MOUSEWHEEL to the grid, then click+PgDn, then a real
  wheel turn) until a method that has been seen to work stops moving it. If completeness can't be shown, the run ends **Partial**
  (exit code 3) with "ROW LIST INCOMPLETE" in `_run_status.json` (`RowsComplete=false`, `RowsIncomplete=<reason>`).
