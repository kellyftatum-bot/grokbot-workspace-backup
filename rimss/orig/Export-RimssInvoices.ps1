<#
.SYNOPSIS
  Odin RIMSS invoice robot: exports the previous business day's Sandy-store on-account invoices
  from RIMSS WinNetStar as PDFs and writes manifest.csv for the email step.

.DESCRIPTION
  Drives the RIMSS desktop app the way Kelly does (Customer Sales Report, Custom date range, Fetch,
  open each invoice, Customer Master, Print > Document > No (= preview), Export To > PDF File).
  Built-in Windows pieces only: window handles (exact button/field positions and text), Windows OCR
  to verify every screen, UI Automation for the Windows Save As dialog, mouse/keyboard input.

  SAFETY
   * Every click target is verified (OCR text or control text) and must land on a RIMSS window;
     typing is refused unless RIMSS is the foreground window.
   * Only ever answers "No" to "Print Now" (never prints to paper). Never clicks Save, Send Email or
     Email Invoices. Answers "No" to any "save changes?" prompt.
   * If anyone moves the mouse or types while it runs, it stops immediately.
   * Nothing is emailed. Output = PDFs + manifest.csv in  ...\Grok Bot\Invoices\YYYY-MM-DD\

.PARAMETER DryRun        Navigate and read everything (grid, each invoice, Customer Master) but do not export invoice PDFs.
.PARAMETER MaxInvoices   Process at most N invoices (testing). 0 = all.
.PARAMETER InvoiceDate   Override the invoice date to pull (default = previous business day).
.PARAMETER RowSource     Auto (export grid to CSV via the report's Print preview, fall back to OCR), Export, or Ocr.
.PARAMETER NoCountdown   Skip the 30-second "Odin is about to use RIMSS" warning window.
.PARAMETER Force         Run even if today is not a business day / outside the time window / already done.
.PARAMETER NoLaunch      Do not start RIMSS if it is closed (just log and exit).
.PARAMETER Scheduled     Set by the scheduled task (enables the time-window and already-done checks).
.PARAMETER PreflightOnly Date logic + pre-flight checks only. Sends no input at all (reports which monitor RIMSS is on).
.PARAMETER PreflightMoveCheck  Pre-flight, then moves the RIMSS window to the primary monitor (maximized), reports its
                         position, and puts it back where it was. No clicks or keys - but the window visibly moves.

.EXAMPLE  .\Export-RimssInvoices.ps1 -PreflightOnly
.EXAMPLE  .\Export-RimssInvoices.ps1 -DryRun -MaxInvoices 2 -NoCountdown
.EXAMPLE  .\Export-RimssInvoices.ps1 -MaxInvoices 1 -InvoiceDate 2026-10-07 -NoCountdown
#>
[CmdletBinding()]
param(
  [switch]$DryRun,
  [int]$MaxInvoices = 0,
  [Nullable[datetime]]$InvoiceDate = $null,
  [ValidateSet('Auto', 'Export', 'Ocr')][string]$RowSource = 'Ocr',
  [switch]$NoCountdown,
  [switch]$Force,
  [switch]$NoLaunch,
  [switch]$Scheduled,
  [switch]$PreflightOnly,
  [switch]$PreflightMoveCheck
)

$ErrorActionPreference = 'Stop'
$AutomationDir = $PSScriptRoot
. (Join-Path $AutomationDir 'RimssLib.ps1')

# ============================================================== configuration (config.json overrides)
$Cfg = [ordered]@{
  OutputRoot                = 'C:\Users\Kelly\OneDrive\Grok Bot\Invoices'
  AppRef                    = "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\RIMSS\RIMSS.WinNetStar.appref-ms"
  Store                     = 'Sandy'
  DocTypePattern            = '^Invoice'
  RequirePositiveAccount    = $true
  MinAmountAccount          = 0.01
  SkipCustomerTypePattern   = '^(G[O0]V|GSA)'
  ReviewCustomerTypePattern = '^STATE'
  InvoicePrefix             = 'SLC-'
  Holidays                  = @('NewYearsDay', 'MemorialDay', 'IndependenceDay', 'LaborDay', 'Thanksgiving', 'ChristmasDay')
  EarliestStart             = '08:25'
  LatestStart               = '12:00'
  CountdownSeconds          = 30
  OcrScale                  = 2.0
  FirstAutomatedDate        = '2026-10-09'
  MaxConsecutiveFailures    = 2
}
$cfgPath = Join-Path $AutomationDir 'config.json'
if (Test-Path $cfgPath) {
  $j = Get-Content $cfgPath -Raw | ConvertFrom-Json
  foreach ($prop in $j.PSObject.Properties) { if ($prop.Name -notlike '_*') { $Cfg[$prop.Name] = $prop.Value } }
}
$Culture = [System.Globalization.CultureInfo]::InvariantCulture

# ============================================================== logging / status
$LogDir = Join-Path $AutomationDir 'logs'
$ShotDir = Join-Path $LogDir 'screenshots'
$WorkDir = Join-Path $AutomationDir 'work'
$StatusDir = Join-Path $AutomationDir 'status'
New-Item -ItemType Directory -Force -Path $WorkDir, $StatusDir | Out-Null
$LogPath = Initialize-Log $LogDir $ShotDir
$RunStart = Get-Date
Write-Log ("==== Odin RIMSS invoices start  DryRun={0} MaxInvoices={1} RowSource={2} Scheduled={3} Force={4} PreflightOnly={5}" -f $DryRun, $MaxInvoices, $RowSource, $Scheduled, $Force, $PreflightOnly)

$Status = [ordered]@{ RunStart = $RunStart.ToString('s'); RunEnd = $null; InvoiceDate = $null; Result = 'Running'; Message = ''
  Candidates = 0; Exported = 0; Skipped = 0; Errors = 0; DryRun = [bool]$DryRun; Manifest = $null; Log = $LogPath; MissedDays = @() }
$script:DayDir = $null
function Save-Status([string]$Result, [string]$Message) {
  $Status.Result = $Result; $Status.Message = $Message; $Status.RunEnd = (Get-Date).ToString('s')
  $json = $Status | ConvertTo-Json -Depth 4
  Set-Content -LiteralPath (Join-Path $StatusDir 'last_run.json') -Value $json -Encoding UTF8
  # only real attempts write the per-day status (so "not a business day" etc. never mark a day done)
  if ($script:DayDir -and (Test-Path $script:DayDir) -and $Result -notin 'NotBusinessDay', 'OutsideWindow', 'PreflightOK', 'MoveCheckOK', 'MoveCheckFailed') {
    Set-Content -LiteralPath (Join-Path $script:DayDir '_run_status.json') -Value $json -Encoding UTF8 }
}
function Exit-Run([int]$Code, [string]$Result, [string]$Message) {
  Write-Log "EXIT $Code ($Result): $Message" $(if ($Code -eq 0) { 'INFO' } else { 'WARN' })
  Save-Status $Result $Message
  Disable-KeepAwake
  if ($script:Mutex) { try { $script:Mutex.ReleaseMutex() } catch {} }
  exit $Code
}

$script:Mutex = New-Object System.Threading.Mutex($false, 'Local\OdinRimssInvoices')
if (-not $script:Mutex.WaitOne(0)) { Write-Log 'Another copy is already running - exiting.' 'WARN'; exit 3 }

# ============================================================== 1. which invoice date?
$Today = (Get-Date).Date
$holidays = @($Cfg.Holidays)
if ($InvoiceDate) { $Target = ([datetime]$InvoiceDate).Date; Write-Log "Invoice date overridden: $($Target.ToString('yyyy-MM-dd'))" }
else {
  if (-not (Test-BusinessDay $Today $holidays) -and -not $Force) { Exit-Run 0 'NotBusinessDay' "Today ($($Today.ToString('ddd yyyy-MM-dd'))) is not a business day." }
  $Target = Get-PreviousBusinessDay $Today $holidays
}
$TargetText = $Target.ToString('M/d/yyyy', $Culture)
$Status.InvoiceDate = $Target.ToString('yyyy-MM-dd')
$script:DayDir = Join-Path $Cfg.OutputRoot $Target.ToString('yyyy-MM-dd')
$ManifestPath = Join-Path $script:DayDir 'manifest.csv'
$Status.Manifest = $ManifestPath
Write-Log "Target invoice date: $($Target.ToString('dddd yyyy-MM-dd')) (typed into RIMSS as $TargetText). Output folder: $script:DayDir"

try {
  $first = [datetime]::ParseExact($Cfg.FirstAutomatedDate, 'yyyy-MM-dd', $Culture)
  $d = $first; $missed = @()
  while ($d -lt $Target) {
    if (Test-BusinessDay $d $holidays) {
      $st = Join-Path (Join-Path $Cfg.OutputRoot $d.ToString('yyyy-MM-dd')) '_run_status.json'
      $ok = $false; if (Test-Path $st) { $ok = ((Get-Content $st -Raw | ConvertFrom-Json).Result -eq 'Success') }
      if (-not $ok) { $missed += $d.ToString('yyyy-MM-dd') }
    }
    $d = $d.AddDays(1)
  }
  $Status.MissedDays = $missed
  if ($missed.Count) { Write-Log ("Earlier invoice days without a completed run: {0} (rerun with -InvoiceDate)" -f ($missed -join ', ')) 'WARN' }
} catch { Write-Log "Missed-day check failed: $_" 'WARN' }

if ($Scheduled -and -not $Force) {
  $now = Get-Date
  $early = [datetime]::ParseExact($Cfg.EarliestStart, 'HH:mm', $Culture).TimeOfDay
  $late = [datetime]::ParseExact($Cfg.LatestStart, 'HH:mm', $Culture).TimeOfDay
  if ($now.TimeOfDay -lt $early -or $now.TimeOfDay -gt $late) { Exit-Run 0 'OutsideWindow' "Outside the run window ($($Cfg.EarliestStart)-$($Cfg.LatestStart))." }
  $st = Join-Path $script:DayDir '_run_status.json'
  if (Test-Path $st) {
    $prev = Get-Content $st -Raw | ConvertFrom-Json
    if ($prev.Result -in 'Success', 'SkippedByUser' -and -not $prev.DryRun) { Write-Log "Already completed for $($Status.InvoiceDate) at $($prev.RunEnd) - nothing to do."; exit 0 }
  }
}
New-Item -ItemType Directory -Force -Path $script:DayDir | Out-Null

# ============================================================== manifest helpers
$Manifest = New-Object System.Collections.ArrayList
if (Test-Path $ManifestPath) { foreach ($mr in (Import-Csv $ManifestPath)) { [void]$Manifest.Add($mr) }; Write-Log "Loaded existing manifest with $($Manifest.Count) rows (resume mode)." }
$ManifestCols = 'InvoiceDate', 'InvoiceNumber', 'DocNumber', 'Customer', 'CustomerCode', 'CustomerType', 'Email', 'EmailSource', 'PdfPath', 'Skipped', 'AmountAccount', 'Verified', 'Notes', 'EmailSent', 'SentAt', 'SentMessageId'
function Set-ManifestRow([hashtable]$Row) {
  $o = [ordered]@{}; foreach ($c in $ManifestCols) { $o[$c] = if ($Row.ContainsKey($c) -and $null -ne $Row[$c]) { [string]$Row[$c] } else { '' } }
  $obj = [pscustomobject]$o
  $existing = @($Manifest | Where-Object { $_.InvoiceNumber -eq $obj.InvoiceNumber })
  foreach ($e in $existing) { foreach ($k in 'EmailSent', 'SentAt', 'SentMessageId') { if (-not $obj.$k -and $e.PSObject.Properties[$k] -and $e.$k) { $obj.$k = $e.$k } } }   # never lose the "already emailed" record
  foreach ($e in $existing) { $Manifest.Remove($e) }
  [void]$Manifest.Add($obj)
  $Manifest | Sort-Object InvoiceNumber | Select-Object $ManifestCols | Export-Csv -LiteralPath $ManifestPath -NoTypeInformation -Encoding UTF8
}
function Get-SafeFileName([string]$s) { $s = ($s -replace '[\\/:*?"<>|]', ' ' -replace '\s+', ' ').Trim().TrimEnd('.'); if ($s.Length -gt 90) { $s = $s.Substring(0, 90).Trim() }; return $s }
function ConvertFrom-Money([string]$s) {
  if ([string]::IsNullOrWhiteSpace($s)) { return $null }
  $neg = $s -match '^\s*\(|-'
  $n = $s -replace '[^0-9.]', ''
  if ($n -eq '' -or $n -eq '.') { return $null }
  $v = [double]::Parse($n, $Culture); if ($neg) { $v = - $v }; return $v
}

# ============================================================== 2. pre-flight (no input is sent here)
if (Test-SessionLocked) { Exit-Run 10 'Locked' 'The PC is locked (or at the sign-in screen) - RIMSS cannot be driven. Nothing was done.' }

$proc = Get-RimssProcess
if (-not $proc) {
  if ($NoLaunch -or $PreflightOnly -or $PreflightMoveCheck) { Exit-Run 11 'RimssClosed' 'RIMSS is not running.' }
  if (-not (Test-Path $Cfg.AppRef)) { Exit-Run 11 'RimssClosed' "RIMSS is not running and the Start-menu shortcut was not found: $($Cfg.AppRef)" }
  Write-Log "RIMSS is not running - starting it via $($Cfg.AppRef)"
  Start-Process -FilePath $Cfg.AppRef
  $proc = Wait-Until -TimeoutSec 120 -What 'RIMSS process' -Condition { Get-RimssProcess }
  if (-not $proc) { Save-Shot 'rimss_launch_failed' | Out-Null; Exit-Run 11 'RimssClosed' 'RIMSS did not start within 2 minutes (Smart App Control or ClickOnce problem?).' }
}
$loggedIn = Wait-Until -TimeoutSec 180 -What 'RIMSS main window' -Condition {
  $pp = Get-RimssProcess; if ($pp) { $pp.Refresh(); if ($pp.MainWindowTitle -match 'RIMSS\.WinNetStar.*Location:') { $pp } } }
if (-not $loggedIn) { Save-Shot 'rimss_not_logged_in' | Out-Null; Exit-Run 12 'NotLoggedIn' 'RIMSS is open but not logged in (no main window with Company/Location) after 3 minutes.' }
$proc = $loggedIn
$Main = $proc.MainWindowHandle
$script:RimssPid = $proc.Id
Write-Log "RIMSS pid $($proc.Id): '$($proc.MainWindowTitle)'"
if ($proc.MainWindowTitle -notmatch [regex]::Escape("Location:$($Cfg.Store)")) { Write-Log "RIMSS is logged into a different location than $($Cfg.Store) - continuing (the report is filtered by the Location column)." 'WARN' }

$tops = @(Get-ProcessTopWindows $proc.Id | Where-Object { $_.Hwnd -ne $Main -and $_.W -gt 60 -and $_.H -gt 40 })
if ($tops.Count) {
  $desc = ($tops | ForEach-Object { "'$($_.Title)' ($($_.W)x$($_.H))" }) -join ', '
  Save-Shot 'preflight_extra_windows' | Out-Null
  Exit-Run 13 'RimssBusy' "RIMSS already has another window/dialog open: $desc. Not touching it."
}
$openTabs = Get-MdiChildren $Main
Write-Log ("Open RIMSS tabs: {0}" -f (($openTabs | ForEach-Object { $_.Title }) -join ' | '))
$unsaved = @($openTabs | Where-Object { $_.Title -match '^POS Document' })
if ($unsaved.Count) { Write-Log "Kelly has invoice tab(s) open ($((($unsaved | ForEach-Object { $_.Title }) -join ', '))) - they will be left alone." 'WARN' }

$scr = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
Write-Log "Primary screen $($scr.Width)x$($scr.Height) (calibrated for 1920x1080 at 100% scaling). Idle for $([int]([RimssNative]::IdleMs()/1000)) s."
if ($scr.Width -ne 1920 -or $scr.Height -ne 1080) { Write-Log 'Screen resolution differs from calibration - OCR still works but watch the first run.' 'WARN' }

Write-Log "RIMSS window: $(Get-WindowLayoutText $Main)" 
if (-not [System.Windows.Forms.Screen]::FromHandle($Main).Primary) { Write-Log 'RIMSS is on a secondary monitor - the run will move it to the primary monitor and put it back afterwards.' }
if ($PreflightOnly -and -not $PreflightMoveCheck) { Exit-Run 0 'PreflightOK' 'Pre-flight passed (no input was sent).' }
if ($PreflightMoveCheck) {
  $orig = Move-WindowToPrimary $Main
  $after = Get-WindowLayoutText $Main; $ok = Test-OnPrimaryMaximized $Main
  Write-Log "After move: $after (on primary + maximized = $ok)"
  Save-Shot 'movecheck_after_move' | Out-Null
  Start-Sleep -Seconds 2
  [void](Restore-WindowLayout $Main $orig); Start-Sleep -Milliseconds 800
  Write-Log "Restored: $(Get-WindowLayoutText $Main) (original placement $([RimssWin2]::Describe($orig)))"
  if ($ok) { Exit-Run 0 'MoveCheckOK' "Window move check passed: $after" } else { Exit-Run 1 'MoveCheckFailed' "RIMSS did not end up maximized on the primary monitor: $after" }
}

# ============================================================== 3. countdown warning / done notice
function Show-Countdown([int]$Seconds) {
  $form = New-Object System.Windows.Forms.Form
  $form.Text = 'Odin - RIMSS invoices'; $form.TopMost = $true; $form.StartPosition = 'CenterScreen'
  $form.Size = New-Object System.Drawing.Size(470, 215); $form.FormBorderStyle = 'FixedDialog'; $form.MaximizeBox = $false; $form.MinimizeBox = $false
  $lbl = New-Object System.Windows.Forms.Label; $lbl.Location = '15,12'; $lbl.Size = '430,95'; $lbl.Font = New-Object System.Drawing.Font('Segoe UI', 10)
  $form.Controls.Add($lbl)
  $mk = { param($t, $x, $r) $b = New-Object System.Windows.Forms.Button; $b.Text = $t; $b.Location = "$x,118"; $b.Size = '132,32'; $b.DialogResult = $r; $form.Controls.Add($b); $b }
  [void](& $mk 'Start now' 15 ([System.Windows.Forms.DialogResult]::OK))
  [void](& $mk 'Wait 15 min' 160 ([System.Windows.Forms.DialogResult]::Retry))
  [void](& $mk 'Skip today' 305 ([System.Windows.Forms.DialogResult]::Abort))
  $script:cd = $Seconds
  $upd = { $lbl.Text = "Odin is about to pull yesterday's invoices out of RIMSS.`nIt will use the mouse and keyboard for a few minutes - please don't touch them until it says it's done.`n`nStarting in $($script:cd) seconds..." }
  & $upd
  $timer = New-Object System.Windows.Forms.Timer; $timer.Interval = 1000
  $timer.Add_Tick({ $script:cd--; & $upd; if ($script:cd -le 0) { $timer.Stop(); $form.DialogResult = [System.Windows.Forms.DialogResult]::OK; $form.Close() } })
  $timer.Start()
  $r = $form.ShowDialog(); $timer.Stop(); $form.Dispose()
  return $r
}
function Show-Done([string]$Text, [string]$Icon = 'Info') {
  try {
    $ni = New-Object System.Windows.Forms.NotifyIcon
    $ni.Icon = [System.Drawing.SystemIcons]::Information; $ni.Visible = $true
    $ni.ShowBalloonTip(15000, 'Odin - RIMSS invoices', $Text, [System.Windows.Forms.ToolTipIcon]::$Icon)
    for ($i = 0; $i -lt 30; $i++) { [System.Windows.Forms.Application]::DoEvents(); Start-Sleep -Milliseconds 200 }
    $ni.Dispose()
  } catch { }
}
if (-not $NoCountdown) {
  for ($attempt = 1; $attempt -le 4; $attempt++) {
    $r = Show-Countdown $Cfg.CountdownSeconds
    if ($r -eq [System.Windows.Forms.DialogResult]::Abort) { Exit-Run 0 'SkippedByUser' 'Kelly chose "Skip today".' }
    if ($r -eq [System.Windows.Forms.DialogResult]::Retry) { Write-Log 'Kelly asked to wait 15 minutes.'; Start-Sleep -Seconds 900; continue }
    break
  }
  if (Test-SessionLocked) { Exit-Run 10 'Locked' 'The PC was locked while waiting.' }
  $tops = @(Get-ProcessTopWindows $proc.Id | Where-Object { $_.Hwnd -ne $Main -and $_.W -gt 60 -and $_.H -gt 40 })
  if ($tops.Count) { Exit-Run 13 'RimssBusy' 'A RIMSS dialog opened while waiting - not touching it.' }
}
# ============================================================== RIMSS UI helpers
$script:GuardPid = $proc.Id
$script:OpenedWindows = New-Object System.Collections.ArrayList   # top-level windows this run caused (safe unwind)
$script:OpenedDocs = New-Object System.Collections.ArrayList      # invoice tabs this run opened

function Get-RimssTop { Get-ProcessTopWindows $script:RimssPid }
function Get-ReportChild { Get-MdiChildren $Main | Where-Object { $_.Title -eq 'Customer Sales Report' } | Select-Object -First 1 }
function Invoke-MdiActivate([IntPtr]$Child) {
  $mdi = Get-MdiClient $Main; $res = [IntPtr]::Zero
  [void][RimssNative]::SendMessageTimeout($mdi.Hwnd, 0x0222, $Child, [IntPtr]::Zero, 2, 3000, [ref]$res)  # WM_MDIACTIVATE (no input)
  Start-Sleep -Milliseconds 600
}
function Get-RectOcr([IntPtr]$Hwnd, [int]$Top = 0, [int]$Height = 0, [double]$Scale = $Cfg.OcrScale) {
  $r = [RimssNative]::RectOf($Hwnd)
  $sb = [System.Windows.Forms.Screen]::FromHandle($Hwnd).Bounds      # clamp to the monitor the window is on
  $x = [Math]::Max($sb.X, $r.L); $y = [Math]::Max($sb.Y, $r.T + $Top)
  $w = [Math]::Min($r.R, $sb.Right) - $x; $h = if ($Height -gt 0) { $Height } else { [Math]::Min($r.B, $sb.Bottom) - $y }
  return (Get-OcrOfRect -X $x -Y $y -W $w -H $h -Scale $Scale)
}
function Click-OcrTarget($Match, [string]$Why, [switch]$Double) {
  if (-not $Match) { throw "Could not find '$Why' on screen." }
  Invoke-Click -X $Match.CX -Y $Match.CY -Double:$Double -Why $Why
}
function Wait-NewRimssWindow($Before, [string]$TitlePattern = '.', [int]$TimeoutSec = 20, [int]$MinW = 20) {
  $beforeSet = @{}; foreach ($b in $Before) { $beforeSet[[int64]$b.Hwnd] = 1 }
  $w = Wait-Until -TimeoutSec $TimeoutSec -What "RIMSS window $TitlePattern" -Condition {
    Get-RimssTop | Where-Object { -not $beforeSet.ContainsKey([int64]$_.Hwnd) -and $_.Title -match $TitlePattern -and $_.W -ge $MinW -and $_.H -gt 20 } | Select-Object -First 1 }
  if ($w) { [void]$script:OpenedWindows.Add($w.Hwnd); Write-Log "Window appeared: '$($w.Title)' [$($w.Class)] $($w.W)x$($w.H) at $($w.L),$($w.T)" }
  return $w
}
# Click a button in a dialog: real control with exact text first, OCR of the dialog as fallback.
function Click-DialogButton($Dialog, [string]$Text) {
  $btn = Get-ChildControls $Dialog.Hwnd | Where-Object { $_.Text -match "^&?$Text$" -and $_.W -gt 10 } | Select-Object -First 1
  if ($btn) { Invoke-Click -X $btn.CX -Y $btn.CY -Why "'$Text' button in '$($Dialog.Title)'"; return }
  $lines = Get-OcrOfWindow -Hwnd $Dialog.Hwnd -Scale 2.0
  $m = Find-OcrText $lines $Text | Select-Object -Last 1
  if (-not $m) { Save-Shot "button_not_found_$Text" | Out-Null; throw "Button '$Text' not found in dialog '$($Dialog.Title)'." }
  Invoke-Click -X $m.CX -Y $m.CY -Why "'$Text' (OCR) in '$($Dialog.Title)'"
}
function Wait-WindowGone([IntPtr]$Hwnd, [int]$TimeoutSec = 15) { return [bool](Wait-Until -TimeoutSec $TimeoutSec -Condition { -not (Test-WindowAlive $Hwnd) }) }
# Popup menus (DevExpress) are normally their own top-level windows; fall back to OCR of an area if not.
function Find-MenuItem($Before, [string]$Pattern, $AnchorX, $AnchorY) {
  $menu = Wait-NewRimssWindow -Before $Before -TimeoutSec 5 -MinW 60
  if ($menu) {
    $hit = Wait-Until -TimeoutSec 4 -Condition { Find-OcrText (Get-OcrOfWindow -Hwnd $menu.Hwnd -Scale 2.0) $Pattern | Select-Object -First 1 }
    if (-not $hit) { $mr = [RimssNative]::RectOf($menu.Hwnd); $hit = Find-OcrText (Get-OcrOfRect -X $mr.L -Y $mr.T -W ($mr.R - $mr.L) -H ($mr.B - $mr.T) -Scale 2.5) $Pattern | Select-Object -First 1 }
    if ($hit) { return $hit } }
  return (Wait-OcrInRect -X ([Math]::Max(0, $AnchorX - 60)) -Y $AnchorY -W 420 -H 420 -Pattern $Pattern -TimeoutSec 5)
}
function Resolve-SavePrompt($Before) {
  $pr = Wait-NewRimssWindow -Before $Before -TimeoutSec 3 -MinW 150
  if (-not $pr) { return $false }
  $txt = Get-OcrAllText (Get-OcrOfWindow -Hwnd $pr.Hwnd -Scale 2.0)
  Save-Shot 'unexpected_prompt' | Out-Null
  if ($txt -match '(?i)save|changes|modified') { Write-Log "Save prompt ('$($txt -replace "`n",' ')') - answering No (nothing is saved)." 'WARN'; Click-DialogButton $pr 'No'; return $true }
  Write-Log "Unexpected prompt '$($pr.Title)': $($txt -replace "`n",' ') - closing it." 'WARN'; Close-WindowGracefully $pr.Hwnd; return $true
}
# Safe unwind: WM_CLOSE (no clicks) on windows we opened, newest first; close only invoice tabs WE opened.
function Reset-RimssState {
  Write-Log 'Unwinding: closing dialogs/previews/tabs this run opened.' 'WARN'
  for ($i = $script:OpenedWindows.Count - 1; $i -ge 0; $i--) {
    $h = $script:OpenedWindows[$i]
    if ((Test-WindowAlive $h) -and [RimssNative]::TitleOf($h) -eq 'Print Now') {
      # this question ignores WM_CLOSE; answer No (= preview, never paper) and close the preview
      $b4 = Get-RimssTop
      try { Click-DialogButton ([pscustomobject]@{ Hwnd = $h; Title = 'Print Now' }) 'No'
        $pv = Wait-NewRimssWindow -Before $b4 -TimeoutSec 30 -MinW 600
        if ($pv) { Close-WindowGracefully $pv.Hwnd; [void](Wait-WindowGone $pv.Hwnd 10) } } catch { Write-Log "  Print Now unwind: $_" 'WARN' }
      continue }
    if (Test-WindowAlive $h) { Write-Log "  WM_CLOSE -> '$([RimssNative]::TitleOf($h))'"; Close-WindowGracefully $h; [void](Wait-WindowGone $h 5) }
  }
  $script:OpenedWindows.Clear()
  foreach ($c in @(Get-MdiChildren $Main | Where-Object { $script:OpenedDocs -contains [int64]$_.Hwnd })) {
    $before = Get-RimssTop
    Write-Log "  Closing invoice tab '$($c.Title)'"; Close-WindowGracefully $c.Hwnd; Start-Sleep -Milliseconds 900
    if (Test-WindowAlive $c.Hwnd) { [void](Resolve-SavePrompt $before) }
    $script:OpenedDocs.Remove([int64]$c.Hwnd)
  }
}

# ---------------------------------------------------------------- print preview -> file
function Export-Preview($Preview, [ValidateSet('PDF', 'CSV')][string]$Format, [string]$Path) {
  if (Test-Path -LiteralPath $Path) { Remove-Item -LiteralPath $Path -Force }
  if (-not (Set-Foreground $Preview.Hwnd)) { throw 'Could not bring the print preview to the front.' }
  $m = Wait-Until -TimeoutSec 20 -Condition { Find-OcrText (Get-RectOcr $Preview.Hwnd -Top 0 -Height 140) 'Export( To)?' | Select-Object -First 1 }
  if (-not $m) { Save-Shot 'export_button_missing' | Out-Null; throw "'Export To' button not found in the print preview." }
  $before = Get-RimssTop
  Click-OcrTarget $m 'Export To'
  $itemPattern = if ($Format -eq 'PDF') { 'PDF File' } else { 'CSV File' }
  $item = Find-MenuItem $before $itemPattern $m.CX ($m.CY + 10)
  if (-not $item -and $Format -eq 'PDF') {   # PDF File is the first item and is drawn highlighted (orange), which OCR can miss; it sits one row (44 px) above HTML File
    $h = Find-OcrText (Get-OcrOfRect -X ([Math]::Max(0, $m.CX - 60)) -Y ($m.CY + 10) -W 420 -H 300 -Scale 2.5) 'HTML File' | Select-Object -First 1
    if ($h) { $item = [pscustomobject]@{ CX = $h.CX; CY = $h.CY - 44 }; Write-Log "PDF File located relative to HTML File at $($item.CX),$($item.CY)" } }
  if (-not $item) { Save-Shot 'export_menu' | Out-Null; Send-Keys '{ESC}' 'close export menu'; throw "'$itemPattern' not found in the Export menu." }
  $before = Get-RimssTop
  Click-OcrTarget $item $itemPattern
  $opts = Wait-NewRimssWindow -Before $before -TitlePattern "$Format Export Options" -TimeoutSec 15
  if (-not $opts) { Save-Shot 'export_options_missing' | Out-Null; throw "'$Format Export Options' dialog did not appear." }
  $before = Get-RimssTop
  Click-DialogButton $opts 'OK'
  $dlg = Wait-NewRimssWindow -Before $before -TitlePattern '^Save As$' -TimeoutSec 15
  if (-not $dlg) { Save-Shot 'saveas_missing' | Out-Null; throw "'Save As' dialog did not appear." }
  Set-SaveAsPathAndSave $dlg $Path
  $q = Wait-NewRimssWindow -Before $before -TitlePattern '^Export$' -TimeoutSec 25
  if ($q) { Click-DialogButton $q 'No'; [void](Wait-WindowGone $q.Hwnd 10) } else { Write-Log "No 'open this file?' question appeared." 'WARN' }
  $ok = Wait-Until -TimeoutSec 20 -Condition { if (Test-Path -LiteralPath $Path) { $l1 = (Get-Item -LiteralPath $Path).Length; Start-Sleep -Milliseconds 500; ($l1 -gt 0 -and $l1 -eq (Get-Item -LiteralPath $Path).Length) } }
  if (-not $ok) { Save-Shot 'export_file_missing' | Out-Null; throw "Export finished but the file is missing: $Path" }
  Write-Log "Exported $Format -> $Path ($((Get-Item -LiteralPath $Path).Length) bytes)"
}
# Windows Save As dialog is a standard dialog: UI Automation can fill it in (no typing needed).
function Set-SaveAsPathAndSave($Dlg, [string]$Path) {
  $AE = [System.Windows.Automation.AutomationElement]; $PCond = [System.Windows.Automation.PropertyCondition]
  $Desc = [System.Windows.Automation.TreeScope]::Descendants
  $edit = $null; $deadline = (Get-Date).AddSeconds(3)
  while (-not $edit -and (Get-Date) -lt $deadline) {
  Start-Sleep -Milliseconds 700
  $root = $AE::FromHandle($Dlg.Hwnd)
  $edit = $root.FindFirst($Desc, (New-Object System.Windows.Automation.AndCondition(
        (New-Object $PCond($AE::ControlTypeProperty, [System.Windows.Automation.ControlType]::Edit)),
        (New-Object $PCond($AE::AutomationIdProperty, '1001')))))
  if (-not $edit) {
    foreach ($e in $root.FindAll($Desc, (New-Object $PCond($AE::ControlTypeProperty, [System.Windows.Automation.ControlType]::Edit)))) {
      if ($e.Current.Name -match '^File name') { $edit = $e; break } }
  }
  }
  if (-not $edit) {   # UI Automation could not see the dialog: plain Win32 instead (WM_SETTEXT into the File name Edit, BM_CLICK on Save)
    if (-not ('SaveAsWin32' -as [type])) { Add-Type -TypeDefinition 'using System; using System.Runtime.InteropServices; public static class SaveAsWin32 { [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern IntPtr SendMessage(IntPtr h, int msg, IntPtr w, string l); [DllImport("user32.dll")] public static extern IntPtr SendMessage(IntPtr h, int msg, IntPtr w, IntPtr l); [DllImport("user32.dll")] public static extern int GetDlgCtrlID(IntPtr h); }' }
    $kids = Get-ChildControls $Dlg.Hwnd
    $fe = $kids | Where-Object { $_.Class -eq 'Edit' -and [RimssNative]::ClassOf([RimssNative]::GetParent($_.Hwnd)) -eq 'ComboBox' -and [RimssNative]::ClassOf([RimssNative]::GetParent([RimssNative]::GetParent($_.Hwnd))) -match '^(ComboBoxEx32|FloatNotifySink)$' } | Select-Object -First 1
    $sb = $kids | Where-Object { $_.Class -eq 'Button' -and [SaveAsWin32]::GetDlgCtrlID($_.Hwnd) -eq 1 } | Select-Object -First 1
    if (-not $fe -or -not $sb) { Write-Log ("DIAG SaveAs children: " + (($kids | ForEach-Object { "$($_.Class)[$($_.Text)]" }) -join ' ')) 'WARN'; Save-Shot 'saveas_no_filename' | Out-Null; throw 'Could not find the File name box in Save As.' }
    # type it like a person would (WM_SETTEXT alone is ignored by the Windows 10/11 dialog)
    [void](Set-Foreground $Dlg.Hwnd)
    if ([RimssNative]::GetForegroundWindow() -ne $Dlg.Hwnd) { throw 'Save As is not in front.' }
    Send-Keys '^a' 'select file name'; Send-Text $Path 'file name'; Start-Sleep -Milliseconds 400
    $now = [RimssNative]::TextOf($fe.Hwnd)
    if ($now -ne $Path) { throw "File name box shows '$now' instead of '$Path'." }
    Write-Log "Save As file name set (Win32) to: $Path"
    [void][SaveAsWin32]::SendMessage($sb.Hwnd, 0x00F5, [IntPtr]::Zero, [IntPtr]::Zero)
    Register-OwnInput
    if (-not (Wait-WindowGone $Dlg.Hwnd 10)) {
      if (Get-RimssTop | Where-Object { $_.Title -match 'Confirm Save As' }) { throw 'Windows asked to overwrite an existing file - stopping instead of overwriting.' }
      throw 'Save As dialog did not close.' }
    return }
  $vp = $edit.GetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern)
  $vp.SetValue($Path); Start-Sleep -Milliseconds 300
  if ($vp.Current.Value -ne $Path) { throw "File name box shows '$($vp.Current.Value)' instead of '$Path'." }
  Write-Log "Save As file name set to: $Path"
  $btn = $root.FindFirst($Desc, (New-Object System.Windows.Automation.AndCondition(
        (New-Object $PCond($AE::ControlTypeProperty, [System.Windows.Automation.ControlType]::Button)),
        (New-Object $PCond($AE::AutomationIdProperty, '1')))))
  if (-not $btn) { throw 'Save button not found in Save As.' }
  ($btn.GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern)).Invoke()
  Register-OwnInput
  if (-not (Wait-WindowGone $Dlg.Hwnd 10)) {
    if (Get-RimssTop | Where-Object { $_.Title -match 'Confirm Save As' }) { throw 'Windows asked to overwrite an existing file - stopping instead of overwriting.' }
    throw 'Save As dialog did not close.'
  }
}

# ---------------------------------------------------------------- Customer Sales Report tab
function Open-CustomerSalesReport {
  $child = Get-ReportChild
  if ($child) { Invoke-MdiActivate $child.Hwnd }
  else {
    Write-Log 'Customer Sales Report tab not open - opening Reports > Customers > Customer Sales Report'
    $rep = Find-ReportsMenu
    if (-not $rep) { Save-Shot 'reports_menu_not_found' $Main | Out-Null; throw "Could not find the 'Reports' menu in the RIMSS menu bar." }
    $before = Get-RimssTop
    Click-OcrTarget $rep 'Reports menu'
    $cust = Find-MenuItem $before 'Customers' $rep.CX ($rep.CY + 10)
    if (-not $cust) {   # the drop-down may not be a separate window: read the area under the menu title
      $cust = Find-OcrText (Get-OcrOfRect -X ([Math]::Max(0, $rep.X - 20)) -Y ($rep.CY + 8) -W 360 -H 520 -Scale 2.5) '^Customers\b' | Select-Object -First 1 }
    if (-not $cust) { Send-Keys '{ESC}' 'close menu'; throw "'Customers' not found in the Reports menu." }
    $before = Get-RimssTop
    Click-OcrTarget $cust 'Reports > Customers'
    $csr = Find-MenuItem $before 'Customer Sales Report' ($cust.CX + 120) ($cust.CY - 20)
    if (-not $csr) {   # submenu opens to the right of 'Customers' (or to the left near the screen edge)
      $sb = [System.Windows.Forms.Screen]::FromHandle($Main).Bounds
      $csr = Find-OcrText (Get-OcrOfRect -X $sb.X -Y ([Math]::Max($sb.Y, $cust.CY - 40)) -W $sb.Width -H ([Math]::Min(700, $sb.Bottom - $cust.CY + 40)) -Scale 2.0) 'Customer Sales Report' |
        Where-Object { [Math]::Abs($_.CX - $cust.CX) -gt 60 } | Select-Object -First 1 }
    if (-not $csr) { Send-Keys '{ESC}{ESC}' 'close menu'; throw "'Customer Sales Report' not found under Reports > Customers." }
    Click-OcrTarget $csr 'Customer Sales Report'
    $script:OpenedWindows.Clear()
    $child = Wait-Until -TimeoutSec 30 -Condition { Get-ReportChild }
    if (-not $child) { throw 'Customer Sales Report tab did not open.' }
  }
  $fetch = Wait-Until -TimeoutSec 10 -Condition { Find-Control $child.Hwnd '^Fetch$' | Where-Object { $_.W -gt 20 -and $_.L -ge 0 -and $_.T -ge 0 } | Select-Object -First 1 }
  if (-not $fetch) {
    $tab = Find-OcrText (Get-RectOcr $Main -Top 45 -Height 30) 'Customer Sales Report' | Select-Object -First 1
    Click-OcrTarget $tab 'Customer Sales Report tab'
    $fetch = Wait-Until -TimeoutSec 10 -Condition { Find-Control $child.Hwnd '^Fetch$' | Where-Object { $_.W -gt 20 -and $_.L -ge 0 -and $_.T -ge 0 } | Select-Object -First 1 }
    if (-not $fetch) { throw 'Customer Sales Report is open but its Fetch button is not visible.' }
  }
  Write-Log "Customer Sales Report is active (hwnd $($child.Hwnd))."
  return $child
}
# The RIMSS menu bar is its own child window (full width, ~26 px tall, just under the title bar). OCR exactly that strip.
function Find-ReportsMenu {
  $mr = [RimssNative]::RectOf($Main)
  $bar = Get-ChildControls $Main | Where-Object { $_.H -ge 20 -and $_.H -le 34 -and $_.W -ge (($mr.R - $mr.L) * 0.8) -and $_.T -ge $mr.T -and $_.T -le ($mr.T + 70) } | Sort-Object T | Select-Object -First 1
  $tries = @()
  if ($bar) { $tries += ,@($bar.L, ($bar.T - 2), $bar.W, ($bar.H + 4)) }
  $sb = [System.Windows.Forms.Screen]::FromHandle($Main).Bounds
  $top = [Math]::Max($sb.Y, $mr.T)
  $tries += ,@([Math]::Max($sb.X, $mr.L), $top, ([Math]::Min($mr.R, $sb.Right) - [Math]::Max($sb.X, $mr.L)), 70)
  foreach ($t in $tries) {
    foreach ($scale in 2.0, 3.0) {
      $lines = Get-OcrOfRect -X $t[0] -Y $t[1] -W $t[2] -H $t[3] -Scale $scale
      # menu bar line has neighbours like Company / Payroll / Inventory; avoid the title bar and tab strip
      $hit = Find-OcrText $lines 'Rep\w?rts' | Where-Object { $_.Line -match 'Payroll|Banking|Inventory|Wholegoods|Rental|Company|Windows' -or $bar } | Sort-Object CY | Select-Object -First 1
      if ($hit) { Write-Log "Reports menu found at $($hit.CX),$($hit.CY) (scale $scale)"; return $hit }
    }
  }
  return $null
}
function Get-ReportControls($Child) {
  $ctl = Get-ChildControls $Child.Hwnd
  $fetch = $ctl | Where-Object { $_.Text -eq 'Fetch' } | Select-Object -First 1
  $range = $ctl | Where-Object { $_.Text -eq 'Custom Date Range' } | Select-Object -First 1
  $period = $ctl | Where-Object { $_.Text -eq 'Period' } | Select-Object -First 1
  $dates = @($ctl | Where-Object { $_.IsEdit -and $range -and $_.CX -gt $range.L -and $_.CX -lt ($range.L + $range.W) -and $_.CY -gt $range.T -and $_.CY -lt ($range.T + $range.H) } | Sort-Object L)
  $periodCombo = $ctl | Where-Object { $period -and $_.Class -match 'Window\.b' -and $_.CX -gt $period.L -and $_.CX -lt ($period.L + $period.W) -and $_.CY -gt $period.T -and $_.CY -lt ($period.T + $period.H) } | Select-Object -First 1
  $grid = $ctl | Where-Object { $range -and $_.T -gt ($range.T + $range.H) -and $_.W -gt 800 -and $_.H -gt 300 -and $_.Text -eq '' } | Sort-Object @{ e = { $_.W * $_.H } } -Descending | Select-Object -First 1
  if (-not $fetch -or $dates.Count -lt 2 -or -not $grid) { throw "Report layout not recognised (Fetch=$([bool]$fetch) dates=$($dates.Count) grid=$([bool]$grid))." }
  return [pscustomobject]@{ Fetch = $fetch; From = $dates[0]; To = $dates[1]; PeriodCombo = $periodCombo; Grid = $grid }
}
function Set-DateEdit($Edit, [string]$Text, [string]$Name) {
  for ($try = 1; $try -le 2; $try++) {
    Invoke-Click -X ($Edit.L + 20) -Y $Edit.CY -Why "$Name date box"
    Send-Keys '^a' "select $Name date"; Send-Text $Text "$Name date"; Send-Keys '{TAB}' 'leave date box'
    Start-Sleep -Milliseconds 500
    $now = [RimssNative]::TextOf($Edit.Hwnd)
    if ($now -eq $Text) { Write-Log "$Name date = $now (verified from the control)"; return }
    Write-Log "$Name date shows '$now' after typing '$Text' (try $try)" 'WARN'
  }
  throw "$Name date box would not take $Text."
}

# ---------------------------------------------------------------- grid reading
function Get-GridOcr($Grid) { return (Get-OcrOfRect -X $Grid.L -Y $Grid.T -W $Grid.W -H $Grid.H -Scale $Cfg.OcrScale) }
# Column x-ranges from the header captions; auto-filter row sits right under the header.
function Get-GridLayout($Grid, $Lines) {
  $hdrTop = $Grid.T + 25; $hdrBot = $Grid.T + 62
  # the header row moves down when the grid shows a group/layout caption: anchor on the "Invoice" caption if it is there
  $anchor = $null; foreach ($l in $Lines) { foreach ($w in $l.Words) { if ($w.Text -match '^Invoice' -and $w.Y -ge $Grid.T -and $w.Y -le ($Grid.T + 160) -and (-not $anchor -or $w.Y -lt $anchor.Y)) { $anchor = $w } } }
  if ($anchor) { $hdrTop = $anchor.Y - 6; $hdrBot = $anchor.Y + 31 }
  $hw = @(); foreach ($l in $Lines) { foreach ($w in $l.Words) { if ($w.Y -ge $hdrTop -and $w.Y -le $hdrBot) { $hw += $w } } }
  if ($hw.Count -lt 5) { throw 'Grid column headers not found by OCR.' }
  $row1Y = ($hw | Measure-Object Y -Minimum).Minimum
  $first = @($hw | Where-Object { $_.Y -le $row1Y + 6 } | Sort-Object X)
  $second = @($hw | Where-Object { $_.Y -gt $row1Y + 6 } | Sort-Object X)
  $caps = @(); $cur = $null
  foreach ($w in $first) {
    if ($cur -and ($w.X - $cur.X2) -lt 9) { $cur.Text += ' ' + $w.Text; $cur.X2 = $w.X + $w.W }
    else { if ($cur) { $caps += $cur }; $cur = [pscustomobject]@{ Text = $w.Text; X = $w.X; X2 = $w.X + $w.W; Sub = '' } }
  }
  if ($cur) { $caps += $cur }
  foreach ($c in $caps) { $s = $second | Where-Object { [Math]::Abs($_.X - $c.X) -le 6 } | Select-Object -First 1; if ($s) { $c.Sub = $s.Text } }
  $cols = @{}
  for ($i = 0; $i -lt $caps.Count; $i++) {
    $c = $caps[$i]; $start = $c.X - 6; $end = if ($i + 1 -lt $caps.Count) { $caps[$i + 1].X - 6 } else { $Grid.L + $Grid.W }
    $full = ($c.Text + ' ' + $c.Sub).Trim()
    $key = switch -Regex ($full) {
      '^Invoice ?#' { 'Invoice'; break } '^Loca' { 'Location'; break } '^Date$' { 'Date'; break } '^Doc ?Type' { 'DocType'; break } '^Name$' { 'Name'; break }
      '^Customer Type' { 'CustomerType'; break } '^Amount Account' { 'AmountAccount'; break } '^Total Invoice' { 'TotalInvoice'; break } '^Doc ?#' { 'DocNumber'; break }
      default { $null } }
    if ($key -and -not $cols.ContainsKey($key)) { $cols[$key] = [pscustomobject]@{ Start = $start; End = $end; Caption = $full } }
  }
  $hdrBottom = ($hw | ForEach-Object { $_.Y + $_.H } | Measure-Object -Maximum).Maximum
  return [pscustomobject]@{ Columns = $cols; HeaderBottom = $hdrBottom; FilterRowY = $hdrBottom + 12; DataTop = $hdrBottom + 22 }
}
function Read-GridRowsByOcr($Grid, $Lines, $Layout) {
  $words = @(); foreach ($l in $Lines) { foreach ($w in $l.Words) { if ($w.Y -ge $Layout.DataTop -and $w.Y -lt ($Grid.T + $Grid.H - 45)) { $words += $w } } }
  $rows = @(); $cur = @(); $curY = -100
  foreach ($w in ($words | Sort-Object { $_.Y + $_.H / 2 })) {
    $cy = $w.Y + $w.H / 2
    if ($cur.Count -and [Math]::Abs($cy - $curY) -gt 6) { $rows += , @($cur); $cur = @() }
    if (-not $cur.Count) { $curY = $cy }
    $cur += $w
  }
  if ($cur.Count) { $rows += , @($cur) }
  $out = @()
  foreach ($r in $rows) {
    $o = [ordered]@{ RowY = [int](($r | ForEach-Object { $_.Y + $_.H / 2 } | Measure-Object -Average).Average) }
    foreach ($k in $Layout.Columns.Keys) {
      $c = $Layout.Columns[$k]
      $o[$k] = (($r | Where-Object { ($_.X + $_.W / 2) -ge $c.Start -and ($_.X + $_.W / 2) -lt $c.End } | Sort-Object X | ForEach-Object { $_.Text }) -join ' ').Trim()
    }
    if ($o.Contains('Invoice')) { $o.Invoice = ConvertTo-OcrDigits $o.Invoice }
    if ($o.Invoice -match '^\d{5,8}$') { $out += [pscustomobject]$o }
  }
  return $out
}
function Get-RowsViaExport($Report) {
  $tb = Get-RectOcr $Report.Hwnd -Top 0 -Height 26
  $print = Find-OcrText $tb 'Print' | Where-Object { $_.Line -match 'Refresh' -and $_.Line -match 'Layouts' } | Select-Object -First 1
  $email = Find-OcrText $tb 'Email Invoices' | Select-Object -First 1
  if (-not $print) { throw "Report toolbar 'Print' not found." }
  if ($email -and ($email.X - ($print.X + $print.W)) -lt 40) { throw "Report 'Print' is too close to 'Email Invoices' - refusing to click." }
  $before = Get-RimssTop
  Click-OcrTarget $print 'report Print (grid preview)'
  $pv = Wait-NewRimssWindow -Before $before -TimeoutSec 30 -MinW 600
  if (-not $pv) { throw 'Grid print preview did not open.' }
  $csv = Join-Path $WorkDir ("grid_{0}_{1}.csv" -f $Target.ToString('yyyy-MM-dd'), (Get-Date -Format 'HHmmss'))
  try { Export-Preview $pv 'CSV' $csv }
  finally { if (Test-WindowAlive $pv.Hwnd) { Close-WindowGracefully $pv.Hwnd; [void](Wait-WindowGone $pv.Hwnd 10) } ; $script:OpenedWindows.Clear() }
  [void](Set-Foreground $Main)
  $all = Get-Content -LiteralPath $csv -Encoding UTF8
  $hi = -1; for ($i = 0; $i -lt [Math]::Min(15, $all.Count); $i++) { if ($all[$i] -match 'Invoice' -and $all[$i] -match 'Location') { $hi = $i; break } }
  if ($hi -lt 0) { throw "Exported grid CSV has no recognisable header row ($csv)." }
  $data = @($all[$hi..($all.Count - 1)] | ConvertFrom-Csv)
  $map = @{}
  if ($data.Count) { foreach ($n in $data[0].PSObject.Properties.Name) {
      $k = switch -Regex ($n.Trim()) { '^Invoice ?#' { 'Invoice'; break } '^Location$' { 'Location'; break } '^Date$' { 'Date'; break } '^Doc ?Type$' { 'DocType'; break } '^Name$' { 'Name'; break }
        '^Customer ?Type$' { 'CustomerType'; break } '^Amount ?Account$' { 'AmountAccount'; break } '^Total ?Invoice$' { 'TotalInvoice'; break } '^Doc ?#' { 'DocNumber'; break } '^Customer ?E-?mail' { 'Email'; break } default { $null } }
      if ($k) { $map[$k] = $n } } }
  foreach ($need in 'Invoice', 'Location', 'Date', 'DocType', 'CustomerType', 'AmountAccount') { if ($data.Count -and -not $map.ContainsKey($need)) { throw "Grid export is missing the '$need' column (is it hidden in the layout?)." } }
  $rows = foreach ($d in $data) { $o = [ordered]@{ RowY = 0 }; foreach ($k in $map.Keys) { $o[$k] = ([string]$d.($map[$k])).Trim() }; if ($o.Invoice -match '\d') { $o.Invoice = $o.Invoice -replace '[^\d]', ''; [pscustomobject]$o } }
  Write-Log "Grid export: $(@($rows).Count) rows from $csv"
  return , @($rows)
}
# Scroll the report grid by whole rows. Tries, in order: WM_MOUSEWHEEL sent straight to the grid window (no real input),
# a single click on a grid cell + Page Down, then a real mouse-wheel turn with the pointer over the grid.
# Returns the method name that moved the grid, or $null if nothing moved.
function Get-GridPage($Ctl) {
  $lines = Get-GridOcr $Ctl.Grid; $lay = Get-GridLayout $Ctl.Grid $lines
  $rows = @(Read-GridRowsByOcr $Ctl.Grid $lines $lay)
  return [pscustomobject]@{ Lines = $lines; Layout = $lay; Rows = $rows; Key = (($rows | ForEach-Object { $_.Invoice }) -join ',') }
}
function Send-GridWheel($Ctl, [int]$Notches) {   # $Notches > 0 scrolls down
  $x = $Ctl.Grid.L + [int]($Ctl.Grid.W / 2); $y = $Ctl.Grid.T + [int]($Ctl.Grid.H / 2)
  $delta = if ($Notches -gt 0) { -120 } else { 120 }
  $w = [IntPtr]([int64](($delta -band 0xFFFF) * 65536))
  $l = [IntPtr]([int64]((($y -band 0xFFFF) * 65536) + ($x -band 0xFFFF)))
  $res = [IntPtr]::Zero
  for ($k = 0; $k -lt [Math]::Abs($Notches); $k++) { [void][RimssNative]::SendMessageTimeout($Ctl.Grid.Hwnd, 0x020A, $w, $l, 2, 2000, [ref]$res); Start-Sleep -Milliseconds 60 }
}
function Move-GridDown($Ctl, $Page, [string]$Prefer) {
  $rows = $Page.Rows; $n = [Math]::Max(1, [int][Math]::Floor(($rows.Count - 2) / 3))   # ~3 rows per notch, keep 2 rows of overlap
  $methods = @('wheelmsg', 'clickpgdn', 'realwheel'); if ($Prefer) { $methods = @($Prefer) + @($methods | Where-Object { $_ -ne $Prefer }) }
  foreach ($m in $methods) {
    switch ($m) {
      'wheelmsg' { Send-GridWheel $Ctl $n }
      'clickpgdn' {
        $inv = $Page.Layout.Columns['Invoice']; $cx = if ($inv) { [int](($inv.Start + $inv.End) / 2) } else { $Ctl.Grid.L + 60 }
        $last = $rows[$rows.Count - 1]
        Invoke-Click -X $cx -Y $last.RowY -Why 'focus grid on the last visible row (single click)'; Start-Sleep -Milliseconds 300
        Send-Keys '{PGDN}' 'next grid page' }
      'realwheel' {
        Assert-NoUserActivity 'grid wheel'
        $gx = $Ctl.Grid.L + [int]($Ctl.Grid.W / 2); $gy = $Ctl.Grid.T + [int]($Ctl.Grid.H / 2)
        if ([RimssNative]::PidAtPoint($gx, $gy) -ne $script:GuardPid -and $script:GuardPid -ne 0) { continue }
        [void][RimssNative]::SetCursorPos($gx, $gy); Start-Sleep -Milliseconds 120
        for ($k = 0; $k -lt $n; $k++) { [RimssNative]::mouse_event(0x0800, 0, 0, [uint32]4294967176, [UIntPtr]::Zero); Start-Sleep -Milliseconds 60 }   # -120
        Register-OwnInput }
    }
    Start-Sleep -Milliseconds 900
    $p2 = Get-GridPage $Ctl
    if ($p2.Key -and $p2.Key -ne $Page.Key) { return [pscustomobject]@{ Method = $m; Page = $p2 } }
  }
  return $null
}
# Kelly's rule as a grid filter: Amount Account >= $0.01 (no upper cap). Verified from the filter panel text and the
# visible rows; if it can't be verified it is removed again and the full (scrolled) read is used instead.
function Get-FilterPanelText($Ctl) {
  $gl = Get-GridOcr $Ctl.Grid
  return ((@($gl | Where-Object { $_.Y -gt ($Ctl.Grid.T + $Ctl.Grid.H - 40) }) | ForEach-Object { $_.Text }) -join ' ')
}
function Test-AmountFilterApplied($Ctl) {
  $pt = Get-FilterPanelText $Ctl
  $okPanel = $pt -match '(?i)Amount\s*Acc\w*\]?\s*(>=|>\s*=|≥|is greater than or equal to|greater or equal)\s*\$?\s*0?[\.,]01\b'
  $pg = Get-GridPage $Ctl
  $bad = @($pg.Rows | Where-Object { $_.AmountAccount -and -not ((ConvertFrom-Money $_.AmountAccount) -ge 0.01) })
  Write-Log "Filter panel: '$pt' (amount filter recognised = $okPanel; visible rows $($pg.Rows.Count), below `$0.01: $($bad.Count))"
  return ($okPanel -and $bad.Count -eq 0)
}
function Set-AmountAccountFilter($Ctl) {
  $lay = (Get-GridPage $Ctl).Layout; $c = $lay.Columns['AmountAccount']
  if (-not $c) { Write-Log "Amount Account column not visible - cannot filter by it." 'WARN'; return $false }
  $cx = [int](($c.Start + $c.End) / 2)
  # 1) type the condition into the auto-filter cell
  Invoke-Click -X ($cx + 10) -Y $lay.FilterRowY -Why 'Amount Account auto-filter cell'
  Send-Keys '^a' 'select filter text'; Send-Text '>=0.01' 'amount filter'; Send-Keys '{ENTER}' 'apply filter'; Start-Sleep -Seconds 2
  if (Test-AmountFilterApplied $Ctl) { Write-Log 'Grid filter Amount Account >= 0.01 applied (typed).'; return $true }
  # 2) pick "Greater Than Or Equal To" from the cell's condition button (the "=" at the left of the cell), then type 0.01
  Invoke-Click -X ($cx + 10) -Y $lay.FilterRowY -Why 'Amount Account auto-filter cell'; Send-Keys '^a' 'select'; Send-Keys '{DEL}{ENTER}' 'clear typed text'; Start-Sleep -Seconds 1
  $before = Get-RimssTop
  Invoke-Click -X ([int]$c.Start + 14) -Y $lay.FilterRowY -Why 'Amount Account filter condition button'
  $item = Find-MenuItem $before '(Is )?Greater( Than)? (Or|or) Equal( To)?' ([int]$c.Start) ($lay.FilterRowY + 8)
  if ($item) {
    Click-OcrTarget $item 'condition >='; Start-Sleep -Milliseconds 600
    Invoke-Click -X ($cx + 10) -Y $lay.FilterRowY -Why 'Amount Account auto-filter cell'
    Send-Keys '^a' 'select filter text'; Send-Text '0.01' 'amount filter value'; Send-Keys '{ENTER}' 'apply filter'; Start-Sleep -Seconds 2
    if (Test-AmountFilterApplied $Ctl) { Write-Log 'Grid filter Amount Account >= 0.01 applied (condition menu).'; return $true }
  } else { try { Send-Keys '{ESC}' 'close condition menu' } catch { } }
  # 3) could not verify: remove whatever was typed so the grid is not wrongly narrowed
  Save-Shot 'amount_filter_not_verified' $Main | Out-Null
  try { Invoke-Click -X ($cx + 10) -Y $lay.FilterRowY -Why 'Amount Account auto-filter cell (clear)'; Send-Keys '^a' 'select'; Send-Keys '{DEL}{ENTER}' 'clear amount filter'; Start-Sleep -Seconds 1 } catch { }
  $pt = Get-FilterPanelText $Ctl
  if ($pt -match '(?i)Amount\s*Acc') { throw "Could not set or remove the Amount Account grid filter ('$pt') - stopping rather than reading a wrongly filtered list." }
  Write-Log 'Amount Account grid filter could not be verified - removed it; reading the full (scrolled) list instead.' 'WARN'
  return $false
}# A freshly opened Customer Sales Report has no "Amount Account" column: add it from the grid's Column Chooser
# (right-click a column header > Column Chooser > drag "Amount Account" onto the header row, left of "Customer Type").
function Add-AmountAccountColumn($Ctl) {
  $lines = Get-GridOcr $Ctl.Grid; $lay = Get-GridLayout $Ctl.Grid $lines
  $hdr = $null; foreach ($l in $lines) { foreach ($w in $l.Words) { if ($w.Text -match '^Invoice' -and $w.Y -le ($Ctl.Grid.T + 160) -and (-not $hdr -or $w.Y -lt $hdr.Y)) { $hdr = $w } } }
  $ct = $lay.Columns['CustomerType']
  if (-not $hdr -or -not $ct) { throw "Cannot add the Amount Account column: header row or 'Customer Type' column not found." }
  $hy = [int]($hdr.Y + $hdr.H / 2 + 4)
  $before = Get-RimssTop
  Invoke-Click -X ([int]($hdr.X + $hdr.W / 2)) -Y $hy -Right -Why 'column header menu'
  $cc = Find-MenuItem $before 'Column Chooser' ([int]$hdr.X) $hy
  if (-not $cc) { try { Send-Keys '{ESC}' 'close menu' } catch { }; throw "'Column Chooser' not found in the column header menu." }
  $b2 = Get-RimssTop
  Click-OcrTarget $cc 'Column Chooser'
  $win = Wait-Until -TimeoutSec 8 -Condition { Get-RimssTop | Where-Object { $_.Title -match 'Customi|Column' -and @($b2 | ForEach-Object { [int64]$_.Hwnd }) -notcontains [int64]$_.Hwnd } | Select-Object -First 1 }
  if (-not $win) { $win = Get-RimssTop | Where-Object { $_.Title -match 'Customization' } | Select-Object -First 1 }
  if (-not $win) { throw 'Column Chooser window did not open.' }
  try {
    $r = [RimssNative]::RectOf($win.Hwnd)
    $aa = Find-OcrText (Get-OcrOfRect -X $r.L -Y $r.T -W ($r.R - $r.L) -H ($r.B - $r.T) -Scale 2.5) 'Amount Account' | Select-Object -First 1
    if (-not $aa) { throw "'Amount Account' is not in the Column Chooser list." }
    $tx = [int]$ct.Start + 8; $sx = [int]($aa.X + 15); $sy = [int]$aa.CY
    Assert-NoUserActivity 'drag Amount Account column'
    if ([RimssNative]::PidAtPoint($tx, $hy) -ne $script:GuardPid) { throw 'Drop point is not on RIMSS.' }
    Write-Log "Dragging 'Amount Account' from the Column Chooser ($sx,$sy) to the header row ($tx,$hy)"
    [void][RimssNative]::SetCursorPos($sx, $sy); Start-Sleep -Milliseconds 200
    [RimssNative]::mouse_event(2, 0, 0, 0, [UIntPtr]::Zero); Start-Sleep -Milliseconds 250
    for ($k = 1; $k -le 25; $k++) { [void][RimssNative]::SetCursorPos([int]($sx + ($tx - $sx) * $k / 25), [int]($sy + ($hy - $sy) * $k / 25)); Start-Sleep -Milliseconds 35 }
    Start-Sleep -Milliseconds 400; [RimssNative]::mouse_event(4, 0, 0, 0, [UIntPtr]::Zero); Register-OwnInput; Start-Sleep -Milliseconds 900
  } finally { if (Test-WindowAlive $win.Hwnd) { Close-WindowGracefully $win.Hwnd; Start-Sleep -Milliseconds 600 } }
  $lay2 = Get-GridLayout $Ctl.Grid (Get-GridOcr $Ctl.Grid)
  $gp = (Get-GridOcr $Ctl.Grid | Where-Object { $_.Y -lt ($hdr.Y - 8) -and $_.Y -gt $Ctl.Grid.T } | ForEach-Object { $_.Text }) -join ' '
  if ($gp -match 'Amount\s*Account') { throw "Amount Account ended up in the group-by box instead of the header row ('$gp')." }
  if (-not $lay2.Columns.ContainsKey('AmountAccount')) { throw 'Amount Account column still not visible after adding it.' }
  Write-Log 'Added the Amount Account column to the report grid.'
}# Select Kelly's saved grid layout "Odin" (Layouts menu on the report toolbar). Returns $true if selected.
function Select-OdinLayout($Report) {
  $name = if ($Cfg.GridLayoutName) { [string]$Cfg.GridLayoutName } else { 'Odin' }
  try {
    $tb = Get-RectOcr $Report.Hwnd -Top 0 -Height 26
    $lay = Find-OcrText $tb 'Layouts?' | Select-Object -First 1
    if (-not $lay) { Write-Log "Layouts menu not found on the report toolbar - keeping the current grid layout." 'WARN'; return $false }
    $before = Get-RimssTop
    Click-OcrTarget $lay 'Layouts menu'
    $item = Find-MenuItem $before ([regex]::Escape($name)) ([int]$lay.X) ([int]($lay.CY + 8))
    if (-not $item) { try { Send-Keys '{ESC}' 'close Layouts menu' } catch { }; Write-Log "Layout '$name' not in the Layouts menu - keeping the current grid layout." 'WARN'; return $false }
    Click-OcrTarget $item "layout '$name'"; Start-Sleep -Seconds 2
    Write-Log "Selected grid layout '$name'."
    return $true
  } catch { Write-Log "Could not select layout '$name': $($_.Exception.Message) - keeping the current grid layout." 'WARN'; return $false }
}# Reads every grid row. Completeness is verified: either all rows fit on one screen (blank space under the last row),
# or the grid was scrolled until a scroll method that is proven to work no longer moves it (= bottom reached).
# If that cannot be shown, $script:RowsIncomplete is set and the run ends as Partial with a clear message.
function Get-RowsViaOcr($Ctl) {
  $script:RowsIncomplete = $null
  $lines = Get-GridOcr $Ctl.Grid; $lay = Get-GridLayout $Ctl.Grid $lines
  if (-not $lay.Columns.ContainsKey('AmountAccount')) { Write-Log 'Amount Account column missing - adding it from the Column Chooser.' 'WARN'; Add-AmountAccountColumn $Ctl; $lines = Get-GridOcr $Ctl.Grid; $lay = Get-GridLayout $Ctl.Grid $lines }
  foreach ($need in 'Invoice', 'Location', 'DocType', 'CustomerType', 'AmountAccount', 'Name') { if (-not $lay.Columns.ContainsKey($need)) { throw "Grid column '$need' is not visible on screen (OCR)." } }
  $loc = $lay.Columns['Location']
  Invoke-Click -X ([int](($loc.Start + $loc.End) / 2)) -Y $lay.FilterRowY -Why 'Location auto-filter cell'
  Send-Keys '^a' 'select filter text'; Send-Text $Cfg.Store 'store filter'; Send-Keys '{ENTER}' 'apply filter'; Start-Sleep -Seconds 2
  $script:AmountFiltered = $false
  if ($Cfg.UseAmountGridFilter -ne $false) { $script:AmountFiltered = Set-AmountAccountFilter $Ctl }
  $all = [ordered]@{}; $page = Get-GridPage $Ctl; $n = 0; $method = $null; $moved = $false
  while ($true) {
    $new = 0; foreach ($r in $page.Rows) { if (-not $all.Contains($r.Invoice)) { $all[$r.Invoice] = $r; $new++ } }
    Write-Log "OCR page $n : $($page.Rows.Count) rows, $new new (total $($all.Count))"
    # does the screen have room for more rows? (row pitch from the OCR rows; data area ends ~45 px above the grid bottom)
    $ys = @($page.Rows | ForEach-Object { $_.RowY } | Sort-Object)
    $pitch = if ($ys.Count -ge 2) { ($ys[-1] - $ys[0]) / ($ys.Count - 1) } else { 20 }
    $dataBottom = $Ctl.Grid.T + $Ctl.Grid.H - 45
    $roomLeft = if ($ys.Count) { $dataBottom - $ys[-1] } else { 9999 }
    if ($n -eq 0 -and $roomLeft -gt (2.5 * $pitch)) { Write-Log ("All rows fit on one screen ({0:N0} px free under the last row) - row list is complete." -f $roomLeft); break }
    if ($n -ge 60) { $script:RowsIncomplete = "stopped after 60 grid pages ($($all.Count) rows)"; break }
    $mv = Move-GridDown $Ctl $page $method
    if ($mv) { $method = $mv.Method; $moved = $true; $page = $mv.Page; $n++; continue }
    if ($moved) { Write-Log "Bottom of the grid reached (scrolling with '$method' no longer moves it) - row list is complete ($($all.Count) rows)."; break }
    $script:RowsIncomplete = "the grid is full ($($page.Rows.Count) rows on screen) but could not be scrolled, so rows below '$(@($page.Rows)[-1].Invoice)' were not read"
    Save-Shot 'grid_scroll_failed' $Main | Out-Null
    break
  }
  if ($n -gt 0) {   # back to the top (no input needed)
    Send-GridWheel $Ctl (-4 * ($n + 2)); Start-Sleep -Milliseconds 600
    if ($method -eq 'clickpgdn') { try { Send-Keys '^{HOME}' 'back to top of grid' } catch { } } }
  if ($script:RowsIncomplete) { Write-Log "ROW LIST MAY BE INCOMPLETE: $($script:RowsIncomplete)" 'ERROR' }
  return , @($all.Values)
}# Narrow the grid to one invoice number (Invoice # auto-filter cell) and return that row's position.
function Show-OnlyInvoice($Ctl, [string]$Invoice) {
  $lines = Get-GridOcr $Ctl.Grid; $lay = Get-GridLayout $Ctl.Grid $lines
  if (-not $lay.Columns.ContainsKey('Invoice')) { throw "'Invoice #' column not visible." }
  $c = $lay.Columns['Invoice']; $cx = [int](($c.Start + $c.End) / 2)
  Invoke-Click -X $cx -Y $lay.FilterRowY -Why 'Invoice # auto-filter cell'
  Send-Keys '^a' 'select filter text'; Send-Text $Invoice 'invoice number filter'; Send-Keys '{ENTER}' 'apply filter'
  $row = Wait-Until -TimeoutSec 10 -PollMs 700 -Condition {
    $l2 = Get-GridOcr $Ctl.Grid; $lay2 = Get-GridLayout $Ctl.Grid $l2
    $rows = @(Read-GridRowsByOcr $Ctl.Grid $l2 $lay2)
    $mine = @($rows | Where-Object { $_.Invoice -eq $Invoice -and (-not $_.Location -or $_.Location -match "^$($Cfg.Store)") })
    if ($rows.Count -ge 1 -and @($rows | Where-Object { $_.Invoice -ne $Invoice }).Count -eq 0 -and $mine.Count -eq 1) { $mine[0] } }
  if (-not $row) { Save-Shot "grid_filter_$Invoice" | Out-Null; throw "Grid did not narrow down to exactly one $($Cfg.Store) row for invoice $Invoice." }
  $row | Add-Member -Force NoteProperty ClickX $cx
  return $row
}
function Clear-InvoiceFilter($Ctl) {
  try {
    $lines = Get-GridOcr $Ctl.Grid; $lay = Get-GridLayout $Ctl.Grid $lines; $c = $lay.Columns['Invoice']
    Invoke-Click -X ([int](($c.Start + $c.End) / 2)) -Y $lay.FilterRowY -Why 'Invoice # auto-filter cell (clear)'
    Send-Keys '^a' 'select filter text'; Send-Keys '{DEL}{ENTER}' 'clear invoice filter'
  } catch { Write-Log "Could not clear the Invoice # filter: $_" 'WARN' }
}

# The filter panel's clear button is a small red "x" left of the filter text (an icon, so OCR can't see it):
# find the left-most cluster of strong red pixels on that row.
function Find-ClearFilterX([int]$CY, [int]$MaxX, [int]$MinX) {
  $bmp = [RimssNative]::CaptureScreen($MinX, $CY - 8, [Math]::Max(10, $MaxX - $MinX), 17)
  try {
    $xs = @(); for ($x = 0; $x -lt $bmp.Width; $x++) { for ($y = 0; $y -lt $bmp.Height; $y++) { $c = $bmp.GetPixel($x, $y); if ($c.R -gt 170 -and $c.G -lt 90 -and $c.B -lt 90) { $xs += $x; break } } }
  } finally { $bmp.Dispose() }
  if (-not $xs.Count) { return $null }
  $end = $xs[0]; foreach ($x in $xs) { if ($x - $end -gt 2) { break }; $end = $x }
  return [int]($MinX + ($xs[0] + $end) / 2)
}
# ---------------------------------------------------------------- invoice tab helpers
function Get-FieldByLabel([IntPtr]$Container, $Lines, [string]$LabelPattern, [int]$MinY = -99999, [int]$MaxY = 99999) {
  $lab = Find-OcrText $Lines $LabelPattern -MinY $MinY -MaxY $MaxY | Select-Object -First 1
  if (-not $lab) { return $null }
  $e = Find-EditRightOf -Parent $Container -X ($lab.X + $lab.W) -CY $lab.CY -MaxDistance 250
  if ($e) { $t = [RimssNative]::TextOf($e.Hwnd).Trim(); if ($t) { return [pscustomobject]@{ Text = $t; Source = 'control'; Label = $lab } } }
  $right = $lab.X + $lab.W
  $ws = @(foreach ($ln in $Lines) { foreach ($w in $ln.Words) { if ([Math]::Abs(($w.Y + $w.H / 2) - $lab.CY) -le 9 -and $w.X -ge ($right + 1) -and $w.X -le ($right + 320)) { $w } } }) | Sort-Object X
  $parts = @(); $lastR = $null
  foreach ($w in $ws) { if ($lastR -ne $null -and ($w.X - $lastR) -gt 22) { break }; $parts += $w.Text; $lastR = $w.X + $w.W }
  return [pscustomobject]@{ Text = ($parts -join ' ').Trim(); Source = 'ocr'; Label = $lab }
}
function Open-SubTab($Doc, [string]$Name) {
  $m = Wait-Until -TimeoutSec 4 -Condition { Find-OcrText (Get-RectOcr $Doc.Hwnd -Top 18 -Height 40) $Name | Select-Object -First 1 }
  if (-not $m -and $Name -eq 'General') {   # the General tab has an icon that can spoil OCR: click left of "Deleted Items"
    $d = Find-OcrText (Get-RectOcr $Doc.Hwnd -Top 18 -Height 40) 'Deleted Items' | Select-Object -First 1
    if ($d) { $m = [pscustomobject]@{ CX = [Math]::Max($d.X - 45, 20); CY = $d.CY } } }
  Click-OcrTarget $m "'$Name' sub-tab"
  Start-Sleep -Milliseconds 900
}
function Restore-RimssLayout {
  if (-not $script:LayoutMoved) { return }
  try { [void](Restore-WindowLayout $Main $script:OrigPlacement); Start-Sleep -Milliseconds 500; Write-Log "Put RIMSS back where it was: $(Get-WindowLayoutText $Main)" } catch { Write-Log "Could not restore the RIMSS window layout: $_" 'WARN' }
  $script:LayoutMoved = $false
}
$script:LayoutMoved = $false; $script:OrigPlacement = $null; $script:RowsIncomplete = $null
# ============================================================== 4. RUN
Enable-KeepAwake
$PrevForeground = [RimssNative]::GetForegroundWindow()
$ConsecutiveFailures = 0
$Limited = $false
try {
  Write-Log "RIMSS window before run: $(Get-WindowLayoutText $Main)"
  if (-not (Test-OnPrimaryMaximized $Main)) {
    $script:OrigPlacement = Move-WindowToPrimary $Main; $script:LayoutMoved = $true
    Write-Log "Moved RIMSS to the primary monitor: $(Get-WindowLayoutText $Main) (will put it back afterwards)"
  }
  if (-not (Test-OnPrimaryMaximized $Main)) { throw "Could not move RIMSS onto the primary monitor ($(Get-WindowLayoutText $Main))." }
  if (-not (Set-Foreground $Main -Maximize)) { throw 'Could not bring RIMSS to the front.' }
  $mr = [RimssNative]::RectOf($Main)
  Move-Mouse ($mr.L + 960) ($mr.B - 40)     # park the pointer on the RIMSS status bar
  $report = Open-CustomerSalesReport
  $script:OdinLayout = Select-OdinLayout $report
  $ctl = Get-ReportControls $report
  Save-Shot 'report_before' $Main | Out-Null

  # Period must be "Custom"
  if ($ctl.PeriodCombo) {
    $pt = Get-OcrAllText (Get-OcrOfRect -X $ctl.PeriodCombo.L -Y $ctl.PeriodCombo.T -W $ctl.PeriodCombo.W -H $ctl.PeriodCombo.H -Scale 3)
    if ($pt -notmatch 'Custom') {
      Write-Log "Period shows '$pt' - switching to Custom"
      $before = Get-RimssTop
      Invoke-Click -X ($ctl.PeriodCombo.L + $ctl.PeriodCombo.W - 8) -Y $ctl.PeriodCombo.CY -Why 'Period dropdown arrow'; Start-Sleep -Milliseconds 900
      $item = Find-MenuItem $before 'Custom( Date Range)?' $ctl.PeriodCombo.L ($ctl.PeriodCombo.T + $ctl.PeriodCombo.H)
      if (-not $item) {   # long list: read a taller area under the combo, then try scrolling to the end of the list
        $item = Wait-OcrInRect -X ([Math]::Max(0, $ctl.PeriodCombo.L - 20)) -Y ($ctl.PeriodCombo.T + $ctl.PeriodCombo.H) -W ([Math]::Max(360, $ctl.PeriodCombo.W + 60)) -H 760 -Pattern '(?i)Cust\w*' -TimeoutSec 3 }
      if (-not $item) { Save-Shot 'period_dropdown_open' $Main | Out-Null; for ($k = 0; $k -lt 16; $k++) { Send-Keys '{UP}' 'Period list: scroll up'; Start-Sleep -Milliseconds 250; $item = Find-OcrText (Get-OcrOfRect -X ([Math]::Max(0, $ctl.PeriodCombo.L - 20)) -Y ($ctl.PeriodCombo.T + $ctl.PeriodCombo.H) -W ([Math]::Max(360, $ctl.PeriodCombo.W + 60)) -H 160 -Scale 2.5) '(?i)Custom' | Select-Object -First 1; if ($item) { break } }   # Custom is at the top of a scrolling list
        if (-not $item) { $item = Wait-OcrInRect -X ([Math]::Max(0, $ctl.PeriodCombo.L - 20)) -Y ($ctl.PeriodCombo.T + $ctl.PeriodCombo.H) -W ([Math]::Max(360, $ctl.PeriodCombo.W + 60)) -H 760 -Pattern '(?i)Cust\w*' -TimeoutSec 3 } }
      if (-not $item) { Save-Shot 'period_dropdown_top' $Main | Out-Null; Send-Keys '{ESC}' 'close dropdown'; throw "'Custom' not found in the Period list." }
      Click-OcrTarget $item 'Period = Custom'; $script:OpenedWindows.Clear(); Start-Sleep -Milliseconds 800
      $ctl = Get-ReportControls $report
    } else { Write-Log 'Period is already Custom.' }
  }
  Set-DateEdit $ctl.From $TargetText 'From'
  Set-DateEdit $ctl.To $TargetText 'To'
  Invoke-Click -X $ctl.Fetch.CX -Y $ctl.Fetch.CY -Why 'Fetch'
  $script:prevGrid = '<none>'
  $stable = Wait-Until -TimeoutSec 90 -PollMs 1500 -Condition {
    $t = Get-OcrAllText (Get-GridOcr $ctl.Grid); $same = ($t -eq $script:prevGrid); $script:prevGrid = $t
    if ($same -and ($t -match [regex]::Escape($TargetText) -or $t -notmatch '\d{1,2}/\d{1,2}/\d{4}')) { $true } }
  if (-not $stable) { Save-Shot 'fetch_timeout' $Main | Out-Null; throw 'Grid did not refresh with the target date within 90 s.' }
  Write-Log 'Fetch complete.'

  # Remove saved column filters (e.g. "Amount Account from $0.01 to $1,093.81" would hide bigger invoices).
  $gl = Get-GridOcr $ctl.Grid
  $panel = Find-OcrText $gl 'E\w{0,3}t Filter' -MinY ($ctl.Grid.T + $ctl.Grid.H - 40) | Select-Object -First 1
  if ($panel) {
    $pl = @($gl | Where-Object { [Math]::Abs(($_.Y + $_.H / 2) - $panel.CY) -lt 8 -and $_.X -lt $panel.X } | Sort-Object X)
    $ftxt = ($pl | ForEach-Object { $_.Text }) -join ' '
    if ($pl.Count) {
      $xX = Find-ClearFilterX -CY $panel.CY -MinX ($ctl.Grid.L + 2) -MaxX $pl[0].X
      if (-not $xX -or $xX -gt ($pl[0].X - 20)) { Save-Shot 'clear_x_not_found' $Main | Out-Null; throw 'Could not locate the clear-filter (x) button.' }
      Write-Log "Grid has a saved filter: '$ftxt' - clearing it (the robot applies Kelly's rules in code instead)."
      Invoke-Click -X $xX -Y $panel.CY -Why 'clear-filter (x) in the filter panel'
      Start-Sleep -Seconds 1
      $still = @(Get-GridOcr $ctl.Grid | Where-Object { $_.Y -gt ($ctl.Grid.T + $ctl.Grid.H - 40) -and $_.Text -match '=|from|Sandy' })
      if ($still.Count) { Save-Shot 'filter_not_cleared' $Main | Out-Null; throw "Could not clear the grid filter ('$($still[0].Text)')." }
    }
  }

  # ---- read rows
  $rows = $null
  if ($RowSource -in 'Auto', 'Export') {
    try { $rows = Get-RowsViaExport $report } catch {
      Write-Log "Grid export failed: $($_.Exception.Message)" 'WARN'; Save-Shot 'grid_export_failed' | Out-Null
      Reset-RimssState; [void](Set-Foreground $Main)
      if ($RowSource -eq 'Export') { throw }
    }
  }
  if ($null -eq $rows) { $rows = Get-RowsViaOcr $ctl }
  $rows = @($rows)
  $rowsFile = Join-Path $WorkDir ("rows_{0}.csv" -f $Target.ToString('yyyy-MM-dd'))
  $rows | Export-Csv -LiteralPath $rowsFile -NoTypeInformation -Encoding UTF8
  Write-Log "Rows read: $($rows.Count) (saved to $rowsFile)"
  $Status.RowsRead = $rows.Count; $Status.RowsComplete = (-not $script:RowsIncomplete); if ($script:RowsIncomplete) { $Status.RowsIncomplete = $script:RowsIncomplete }
  try {
    $gl = Get-GridOcr $ctl.Grid; $lay = Get-GridLayout $ctl.Grid $gl
    $seen = @((Read-GridRowsByOcr $ctl.Grid $gl $lay) | ForEach-Object { $_.Invoice })
    $known = @($rows | ForEach-Object { $_.Invoice })
    $missing = @($seen | Where-Object { $known -notcontains $_ })
    if ($missing.Count) { Write-Log "Cross-check: OCR sees invoices that are not in the row list: $($missing -join ', ')" 'WARN' } else { Write-Log "Cross-check OK ($($seen.Count) visible invoice numbers all in the list)." }
  } catch { Write-Log "Cross-check skipped: $_" 'WARN' }

  # ---- choose invoices (Kelly's rules)
  $cands = @(); $ignored = 0
  $dateRx = '^' + [regex]::Escape($TargetText) + '(\s|$)'
  foreach ($r in $rows) {
    $amt = ConvertFrom-Money $r.AmountAccount
    if ($r.Location -notmatch "^$($Cfg.Store)") { $ignored++; continue }
    if ($r.Date -and $r.Date -notmatch $dateRx) { $ignored++; continue }
    if ($Cfg.RequirePositiveAccount -and -not ($amt -ge [double]$Cfg.MinAmountAccount)) { $ignored++; continue }
    $cands += $r
  }
  Write-Log ("{0} {1} on-account rows for {2} ({3} other rows ignored: other stores, paid at the counter, zero/negative)." -f $cands.Count, $Cfg.Store, $TargetText, $ignored)
  $Status.Candidates = $cands.Count
  $todo = @()
  foreach ($r in $cands) {
    $base = @{ InvoiceDate = $Target.ToString('yyyy-MM-dd'); InvoiceNumber = $r.Invoice; DocNumber = $r.DocNumber; Customer = $r.Name; CustomerType = $r.CustomerType
      AmountAccount = $r.AmountAccount; Email = $r.Email; EmailSource = $(if ($r.Email) { 'grid' } else { '' }) }
    if ($r.DocType -notmatch $Cfg.DocTypePattern) { $base.Skipped = "Y - doc type '$($r.DocType)' (not an Invoice; check with Kelly)"; Set-ManifestRow $base; $Status.Skipped++; continue }
    $myAmt = ConvertFrom-Money $r.AmountAccount; $pfx = ($r.Name -replace '[^A-Za-z0-9]', '')
    $pfx = $pfx.Substring(0, [Math]::Min(6, $pfx.Length))
    $offset = $rows | Where-Object { $_.Location -match "^$($Cfg.Store)" -and ((ConvertFrom-Money $_.AmountAccount) + $myAmt) -eq 0 -and $pfx -and (($_.Name -replace '[^A-Za-z0-9]', '') -like "$pfx*") } | Select-Object -First 1
    if ($offset) { $base.Skipped = "Y - reversed by credit $($offset.Invoice) ($($offset.AmountAccount)) the same day; check with Kelly"; Set-ManifestRow $base; $Status.Skipped++; continue }
    if (@($Cfg.AlreadySentInvoices) -contains [string]$r.Invoice) { $base.Skipped = "Y - already emailed (AlreadySentInvoices)"; Set-ManifestRow $base; $Status.Skipped++; continue }
    if ($r.CustomerType -match $Cfg.SkipCustomerTypePattern) { $base.Skipped = "Y - government customer ($($r.CustomerType))"; Set-ManifestRow $base; $Status.Skipped++; continue }
    if ($Cfg.SkipCustomerNamePattern -and $r.Name -match $Cfg.SkipCustomerNamePattern) { $base.Skipped = "Y - government name ($($r.Name))"; Set-ManifestRow $base; $Status.Skipped++; continue }
    if ($Cfg.ReviewCustomerTypePattern -and $r.CustomerType -match $Cfg.ReviewCustomerTypePattern) { $base.Skipped = "Y - customer type '$($r.CustomerType)' (state contract? confirm with Kelly)"; Set-ManifestRow $base; $Status.Skipped++; continue }
    $done = $Manifest | Where-Object { $_.InvoiceNumber -eq $r.Invoice -and $_.PdfPath -and $_.Skipped -eq 'N' -and (Test-Path -LiteralPath $_.PdfPath) } | Select-Object -First 1
    if ($done -and -not $DryRun) { Write-Log "Invoice $($r.Invoice) already exported earlier ($($done.PdfPath)) - skipping."; $Status.Exported++; continue }
    $todo += [pscustomobject]@{ Row = $r; Base = $base }
  }
  if ($MaxInvoices -gt 0 -and $todo.Count -gt $MaxInvoices) { Write-Log "Limiting to the first $MaxInvoices of $($todo.Count) invoices (-MaxInvoices)."; $todo = @($todo[0..($MaxInvoices - 1)]); $Limited = $true }
  Write-Log "Invoices to process now: $($todo.Count)"

  # ---- each invoice
  foreach ($t in $todo) {
    $r = $t.Row; $row = $t.Base.Clone(); $inv = $r.Invoice
    Write-Log "---- Invoice $inv ($($r.Name))"
    try {
      Assert-NoUserActivity "start invoice $inv"
      [void](Set-Foreground $Main); $report = Open-CustomerSalesReport
      $gridRow = Show-OnlyInvoice $ctl $inv
      $beforeDocs = @(Get-MdiChildren $Main | ForEach-Object { [int64]$_.Hwnd })
      Invoke-Click -X $gridRow.ClickX -Y $gridRow.RowY -Double -Why "open invoice $inv"
      $doc = Wait-Until -TimeoutSec 40 -Condition { Get-MdiChildren $Main | Where-Object { $_.Title -match '^POS Document' -and $beforeDocs -notcontains [int64]$_.Hwnd } | Select-Object -First 1 }
      if (-not $doc) { Save-Shot "doc_not_opened_$inv" | Out-Null; throw "Invoice tab did not open for $inv." }
      [void]$script:OpenedDocs.Add([int64]$doc.Hwnd)
      Write-Log "Opened '$($doc.Title)'"
      if ($doc.Title -match '(\d{5,})') { $row.DocNumber = $Matches[1] }
      Start-Sleep -Seconds 1
      $docTop = [RimssNative]::RectOf($doc.Hwnd).T

      # make sure it is the right invoice
      $dl = Get-RectOcr $doc.Hwnd -Top 0 -Height 230
      $invField = Get-FieldByLabel $doc.Hwnd $dl 'Invoice ?#:?'
      $invDigits = if ($invField) { ConvertTo-OcrDigits $invField.Text } else { '' }
      if ($invDigits -ne $inv) {
        $ctlHit = Get-ChildControls $doc.Hwnd | Where-Object { $_.Text -and (ConvertTo-OcrDigits ($_.Text -replace '^SLC-','')) -eq $inv } | Select-Object -First 1
        $ocrHit = $dl | Where-Object { $_.Text -match ('Invoice\D{0,4}' + $inv) } | Select-Object -First 1
        if ($ctlHit) { $invDigits = $inv; $invField = [pscustomobject]@{ Text = $ctlHit.Text; Source = 'control-scan' } }
        elseif ($ocrHit) { $invDigits = $inv; $invField = [pscustomobject]@{ Text = $ocrHit.Text; Source = 'ocr-line' } }
        else { Write-Log ("DIAG label=" + [bool]$invField + " lines: " + (($dl | ForEach-Object { $_.Text }) -join ' | ')) 'WARN'; Write-Log ("DIAG controls: " + ((Get-ChildControls $doc.Hwnd | Where-Object { $_.T -lt ($docTop + 230) } | ForEach-Object { "[$($_.Class -replace 'WindowsForms10\.','')@$($_.L),$($_.T) '$($_.Text)']" }) -join ' ')) 'WARN' }
      }
      if ($invDigits -ne $inv) { Save-Shot "wrong_invoice_$inv" $Main | Out-Null; throw "Opened tab shows Invoice # '$($invField.Text)' - expected $inv." }
      Write-Log "Invoice # verified ($($invField.Source)): $($invField.Text)"
      $nameField = Get-FieldByLabel $doc.Hwnd $dl 'Name:' -MinY ($docTop + 120)
      if ($nameField -and $nameField.Text) { $row.Customer = $nameField.Text }

      # Customer Master sub-tab: customer code + email (read straight from the text boxes)
      Open-SubTab $doc 'Customer Master'
      $cl = Wait-Until -TimeoutSec 8 -Condition { $x = Get-RectOcr $doc.Hwnd -Top 40 -Height 300; if ((Find-OcrText $x 'Ref ID') -and (Find-OcrText $x 'Company Name')) { , $x } }
      if (-not $cl) { $cl = Get-RectOcr $doc.Hwnd -Top 40 -Height 300 }
      $code = Get-FieldByLabel $doc.Hwnd $cl 'Customer Ref ID:?'
      if ($code) { $row.CustomerCode = $code.Text }
      $company = Get-FieldByLabel $doc.Hwnd $cl 'Company Name:?'
      if ($company -and $company.Text -match '[A-Za-z]{2}') { $row.Customer = $company.Text }
      $email = $null
      $emailBtn = Find-Control $doc.Hwnd '^Business Email' | Select-Object -First 1
      if ($emailBtn) { $e = Find-EditRightOf -Parent $doc.Hwnd -X ($emailBtn.L + $emailBtn.W) -CY $emailBtn.CY -MaxDistance 120; if ($e) { $email = [RimssNative]::TextOf($e.Hwnd).Trim() } }
      if (-not $email) { $f = Get-FieldByLabel $doc.Hwnd $cl 'Business Email\S*'; if ($f) { $email = $f.Text } }
      $posEmail = Get-FieldByLabel $doc.Hwnd $cl 'POS Invoice E-?mail( Address)?:?'
      if ($posEmail -and $posEmail.Text -match '@') { $row.Email = $posEmail.Text; $row.EmailSource = 'Customer Master (POS Invoice Email)' }
      elseif ($email -match '@') { $row.Email = $email; $row.EmailSource = 'Customer Master (Business Email)' }
      if (-not $row.Email -and $Cfg.KnownApEmails) {
        foreach ($kp in $Cfg.KnownApEmails.PSObject.Properties) { if ($kp.Name -notlike '_*' -and $row.Customer -match $kp.Name) { $row.Email = $kp.Value; $row.EmailSource = "known AP list (config KnownApEmails: $($kp.Name))"; break } } }
      $govSkip = [bool]($Cfg.SkipCustomerNamePattern -and $row.Customer -match $Cfg.SkipCustomerNamePattern)
      Write-Log "Customer Master: code='$($row.CustomerCode)' email='$($row.Email)' name='$($row.Customer)'"
      Open-SubTab $doc 'General'
      $chkOk = [bool](Wait-Until -TimeoutSec 6 -Condition { Get-RectOcr $doc.Hwnd -Top 0 -Height 230 | Where-Object { (ConvertTo-OcrDigits $_.Text) -match ('Invoice\D{0,4}' + $inv) -or $_.Text -match ('Invoice\D{0,4}' + $inv) } | Select-Object -First 1 })
      if (-not $chkOk) { throw 'Could not get back to the General sub-tab.' }

      if ($govSkip) {
        $row.Skipped = "Y - government name ($($row.Customer))"; $Status.Skipped++; Write-Log "Skipping $inv - government name '$($row.Customer)'."
      } elseif ($DryRun) {
        $row.Skipped = 'DRYRUN - not exported'
      } else {
        # Print > Document > "No" (= Print Preview). NEVER "Yes" (that prints on paper).
        $bar = Get-RectOcr $doc.Hwnd -Top -40 -Height 90
        $cc = Find-OcrText $bar 'Credit( Cards)?' | Select-Object -First 1
        $print = if ($cc) { Find-OcrText $bar 'Print' | Where-Object { [Math]::Abs($_.CY - $cc.CY) -le 8 -and $_.CX -lt $cc.CX -and ($cc.CX - $_.CX) -lt 200 } | Sort-Object CX -Descending | Select-Object -First 1 }
        if (-not $print) { Write-Log ("DIAG toolbar OCR: " + (($bar | ForEach-Object { "[$($_.Y)] $($_.Text)" }) -join ' | ')) 'WARN' }
        if ($print) { Write-Log "Invoice toolbar Print at $($print.CX),$($print.CY)" }
        if (-not $print) { throw "Invoice toolbar 'Print' not found." }
        $before = Get-RimssTop
        Click-OcrTarget $print 'invoice Print menu'
        $docItem = Find-MenuItem $before 'Document' $print.CX ($print.CY + 8)
        if (-not $docItem) { Send-Keys '{ESC}' 'close Print menu'; throw "'Document' not found under Print." }
        $before = Get-RimssTop
        Click-OcrTarget $docItem 'Print > Document'
        $printNow = Wait-NewRimssWindow -Before $before -TitlePattern 'Print Now' -TimeoutSec 20
        if (-not $printNow) { Save-Shot "printnow_missing_$inv" | Out-Null; throw "'Print Now' question did not appear." }
        Start-Sleep -Milliseconds 1200
        $pnBtns = @(Get-ChildControls $printNow.Hwnd | Where-Object { $_.Text -match '^&?(Yes|No)$' })
        $pnText = Get-OcrAllText (Get-OcrOfWindow -Hwnd $printNow.Hwnd -Scale 2.0 -Background)
        Write-Log "Print Now: buttons=$(($pnBtns | ForEach-Object { $_.Text }) -join '/') text=$($pnText -replace '\s+',' ')"
        if ($pnBtns.Count -ne 2 -or $pnText -notmatch '(?i)prev|P.?.?ew|No.{0,3} to|default printer') { Save-Shot "printnow_unexpected_$inv" | Out-Null; throw "'Print Now' dialog text was unexpected: $pnText" }
        $before = Get-RimssTop
        Click-DialogButton $printNow 'No'
        $preview = Wait-NewRimssWindow -Before $before -TimeoutSec 45 -MinW 600
        if (-not $preview) { Save-Shot "preview_missing_$inv" | Out-Null; throw 'Print preview did not open.' }
        [void](Set-Foreground $preview.Hwnd); Start-Sleep -Seconds 1
        $pvText = Get-OcrAllText (Get-OcrOfWindow -Hwnd $preview.Hwnd -Scale 2.5)
        Write-Log ("Preview shows the invoice number: {0}" -f ((ConvertTo-OcrDigits ($pvText -replace "`n", ' ')) -match $inv))
        $name = Get-SafeFileName ("{0} {1}{2}" -f $(if ($row.Customer) { $row.Customer } else { 'Customer' }), $Cfg.InvoicePrefix, $inv)
        $pdf = Join-Path $script:DayDir ($name + '.pdf')
        try { Export-Preview $preview 'PDF' $pdf }
        finally { if (Test-WindowAlive $preview.Hwnd) { Close-WindowGracefully $preview.Hwnd; [void](Wait-WindowGone $preview.Hwnd 15) } }
        $verified = 'N'
        if (Test-PdfFile $pdf) {
          $pt = Get-PdfFirstPageOcrText $pdf
          $invLines = ($pt.Text -split "`n" | Where-Object { $_ -match 'Invoice|SLC' }) -join ' '
          if ((ConvertTo-OcrDigits $invLines) -match $inv) { $verified = 'Y' }
          if (-not $row.CustomerCode -and $pt.Text -match '\(([A-Z0-9]{3,8})\)') { $row.CustomerCode = $Matches[1] }
        }
        if ($verified -ne 'Y') { Write-Log "PDF saved but invoice $inv could not be confirmed inside it - flagged for review." 'WARN' }
        $row.PdfPath = $pdf; $row.Verified = $verified; $row.Skipped = 'N'
        $Status.Exported++
      }
      # close the invoice tab (answer No to any save prompt)
      [void](Set-Foreground $Main)
      $before = Get-RimssTop
      Close-WindowGracefully $doc.Hwnd
      if (-not (Wait-WindowGone $doc.Hwnd 4)) { [void](Resolve-SavePrompt $before); if (-not (Wait-WindowGone $doc.Hwnd 8)) { throw "Invoice tab for $inv would not close." } }
      $script:OpenedDocs.Remove([int64]$doc.Hwnd); $script:OpenedWindows.Clear()
      if (-not $row.Email) { $row.Notes = 'no email in Customer Master - look up the AP contact' }
      Set-ManifestRow $row
      $ConsecutiveFailures = 0
    } catch [System.OperationCanceledException] {
      throw
    } catch {
      $ConsecutiveFailures++; $Status.Errors++
      Write-Log "Invoice $inv FAILED: $($_.Exception.Message)" 'ERROR'
      Save-Shot "error_$inv" | Out-Null
      $row.Skipped = "ERROR - $($_.Exception.Message)"; Set-ManifestRow $row
      Reset-RimssState
      if ($ConsecutiveFailures -ge $Cfg.MaxConsecutiveFailures) { throw "Stopping after $ConsecutiveFailures failures in a row." }
    }
  }
  [void](Set-Foreground $Main); $report = Open-CustomerSalesReport
  Clear-InvoiceFilter $ctl
  $msg = "{0} invoice(s) exported, {1} skipped, {2} error(s) for {3}." -f $Status.Exported, $Status.Skipped, $Status.Errors, $Target.ToString('ddd M/d')
  if ($script:RowsIncomplete) { $msg += " ROW LIST INCOMPLETE: $($script:RowsIncomplete). Invoices further down the report may be missing - Kelly should check the report or rerun." }
  $result = if ($Status.Errors) { 'Partial' } elseif ($script:RowsIncomplete) { 'Partial' } elseif ($DryRun) { 'DryRun' } elseif ($Limited) { 'Partial' } else { 'Success' }
  Save-Status $result $msg
  Write-Log "==== DONE ($result): $msg"
  Restore-RimssLayout
  if ($PrevForeground -ne [IntPtr]::Zero) { [void][RimssNative]::SetForegroundWindow($PrevForeground) }
  Show-Done "Done - $msg You can use the PC again."
  Disable-KeepAwake
  exit $(if ($Status.Errors) { 2 } else { 0 })
}
catch [System.OperationCanceledException] {
  Write-Log $_.Exception.Message 'WARN'
  Save-Shot 'user_activity_abort' | Out-Null
  foreach ($h in @($script:OpenedWindows)) { if (Test-WindowAlive $h) { Close-WindowGracefully $h } }   # our own popups only, no clicks
  Restore-RimssLayout
  Show-Done 'Stopped because the mouse/keyboard was used. It can be re-run when the PC is free.' 'Warning'
  Exit-Run 4 'Interrupted' $_.Exception.Message
}
catch {
  Write-Log "RUN FAILED: $($_.Exception.Message)" 'ERROR'
  Write-Log $_.ScriptStackTrace 'ERROR'
  Save-Shot 'run_failed' | Out-Null
  try { Reset-RimssState } catch { Write-Log "Unwind problem: $_" 'WARN' }
  Restore-RimssLayout
  Show-Done "Problem: $($_.Exception.Message)" 'Error'
  Exit-Run 1 'Failed' $_.Exception.Message
}