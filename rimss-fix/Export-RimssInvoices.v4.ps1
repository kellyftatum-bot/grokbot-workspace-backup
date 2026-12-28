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
  [ValidateSet('Auto', 'Export', 'Ocr')][string]$RowSource = 'Auto',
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
  DocTypePattern            = '^(Invoice|Service ?Inv)'   # (10/27/2026) Kelly: Service Invoices are emailed like regular Invoices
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
  GovernmentCustomerNames   = @()
}
$cfgPath = Join-Path $AutomationDir 'config.json'
if (Test-Path $cfgPath) {
  $j = Get-Content $cfgPath -Raw | ConvertFrom-Json
  foreach ($prop in $j.PSObject.Properties) { if ($prop.Name -notlike '_*') { $Cfg[$prop.Name] = $prop.Value } }
}
$Culture = [System.Globalization.CultureInfo]::InvariantCulture
# (11/13/2026) government skip: resolved AP email on a .gov / simple US state domain, or a GovernmentCustomerNames substring
function Get-GovernmentNameHit([string]$Customer) {
  if (-not $Customer) { return $null }
  foreach ($n in @($Cfg.GovernmentCustomerNames)) {
    $n = ([string]$n).Trim()
    if ($n -and $Customer.ToLowerInvariant().Contains($n.ToLowerInvariant())) { return $n }
  }
  return $null
}
function Test-GovernmentEmailDomain([string]$Email) {
  if (-not $Email -or $Email -notmatch '@') { return $false }
  $domain = (($Email.Trim() -split '@', 2)[1].Trim().TrimEnd('.').Split([char[]]@(' ','>','<'))[0])
  # .gov (any subdomain); simple state domains like agency.state.ut.us or city.ut.us — not a bare example.us
  return [bool]($domain -match '(?i)(^|\.)(gov|state\.[a-z]{2}\.us|[a-z]{2}\.us)$')
}
function Get-EmailDomain([string]$Email) {
  if (-not $Email -or $Email -notmatch '@') { return '' }
  return (($Email.Trim() -split '@', 2)[1].Trim().TrimEnd('.').Split([char[]]@(' ','>','<'))[0])
}
$ManualAutoPath = Join-Path $AutomationDir 'manual_only_auto.txt'
function Get-ManualOnlyInvoices {
  $l = @(@($Cfg.ManualOnlyInvoices) | Where-Object { $_ } | ForEach-Object { ([string]$_).Trim() })
  if (Test-Path -LiteralPath $ManualAutoPath) { $l += @(Get-Content -LiteralPath $ManualAutoPath | ForEach-Object { ($_ -split '\s')[0].Trim() } | Where-Object { $_ -match '^\d+$' }) }
  return $l
}
function Add-ManualOnlyInvoice([string]$Inv, [string]$Why) {
  if ((Get-ManualOnlyInvoices) -contains $Inv) { return }
  Add-Content -LiteralPath $ManualAutoPath -Value ("{0}  # {1:yyyy-MM-dd HH:mm} {2}" -f $Inv, (Get-Date), ($Why -replace '[\r\n]+', ' '))
}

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
  foreach ($e in $existing) { foreach ($k in 'EmailSent', 'SentAt', 'SentMessageId', 'Notes', 'PdfPath') { if (-not $obj.$k -and $e.PSObject.Properties[$k] -and $e.$k) { $obj.$k = $e.$k } } }   # never lose the "already emailed" record
  foreach ($e in $existing) { $Manifest.Remove($e) }
  [void]$Manifest.Add($obj)
  $Manifest | Sort-Object InvoiceNumber | Select-Object $ManifestCols | Export-Csv -LiteralPath $ManifestPath -NoTypeInformation -Encoding UTF8
}
# (10/29/2026) Service Repair Order: find the invoice number in the small 'Inv. #' box by OCR-ing narrow strips along the 'Document Type' line.
function Find-ServiceInvNumber([IntPtr]$Hwnd, [string]$Inv, [switch]$Diag) {
  # (10/30/2026) anchor on the 'Document Type' label itself (screen coords) instead of the window's left edge; scan several
  # scales. Returns the OCR text that matched, or $null. With -Diag logs every strip read.
  $top = Get-RectOcr $Hwnd -Top 0 -Height 230
  $anchor = $top | Where-Object { $_.Text -match '(?i)^\s*Document Type' } | Sort-Object Y | Select-Object -First 1
  if (-not $anchor) { $r = [RimssNative]::RectOf($Hwnd); $ax = $r.L; $ys = @(for ($dy = 40; $dy -le 140; $dy += 20) { $r.T + $dy }) }
  else { $ax = $anchor.X; $ys = @([int]($anchor.Y + $anchor.H / 2)) }
  $seen = @()
  foreach ($cy in $ys) { foreach ($sc in 2.5, 3.0) { for ($x = $ax; $x -lt ($ax + 700); $x += 15) {
    $ls = Get-OcrOfRect -X $x -Y ($cy - 15) -W 90 -H 30 -Scale $sc
    foreach ($l in $ls) { $seen += "$($x):$($l.Text)"; if ((ConvertTo-OcrDigits $l.Text) -eq $Inv) { return $l.Text } } } } }
  if ($Diag) { Write-Log ("DIAG Inv.# strips (anchor x=$ax y=$($ys -join ',')): " + (($seen | Select-Object -Unique) -join ' | ')) 'WARN' }
  return $null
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

# (11/3/2026) leftover-dialog cleanup. Button clicks are BM_CLICK messages (no mouse). Only Cancel/No/Close are ever pressed, never Yes/OK/Print/Send/Save;
# 'No' on 'Print Now' = print preview (never paper). Windows without such a button get WM_CLOSE.
function Get-LeftoverRimssWindows { @(Get-ProcessTopWindows $script:RimssPid | Where-Object { $_.Hwnd -ne $Main -and $_.W -gt 60 -and $_.H -gt 40 }) }
function Close-LeftoverRimssWindow($W) {
  $btns = @(Get-ChildControls $W.Hwnd | Where-Object { $_.W -gt 10 -and $_.Enabled -and $_.Text })
  $txt = (@(Get-ChildControls $W.Hwnd | ForEach-Object { $_.Text }) -join ' ')
  $order = if ($W.Title -eq 'Print Now' -or $txt -match '(?i)save|changes|modified') { 'No', 'Cancel', 'Close' } else { 'Cancel', 'No', 'Close' }
  foreach ($o in $order) {
    $b = $btns | Where-Object { $_.Text -match "^&?$o$" } | Select-Object -First 1
    if ($b) { Write-Log "  Cleanup: '$o' in '$($W.Title)' ($($W.W)x$($W.H))" 'WARN'; [void][RimssNative]::PostMessage($b.Hwnd, 0x00F5, [IntPtr]::Zero, [IntPtr]::Zero); return } }
  Write-Log "  Cleanup: WM_CLOSE -> '$($W.Title)' ($($W.W)x$($W.H))" 'WARN'; Close-WindowGracefully $W.Hwnd
}
# Close leftover dialogs/previews and stray Service/Repair Order tabs; keep watching until quiet (late windows such as a slow 'Print Now').
function Clear-RimssLeftovers([int]$MaxSec = 45, [int]$QuietSec = 9) {
  $end = (Get-Date).AddSeconds($MaxSec); $quietSince = Get-Date
  while ((Get-Date) -lt $end) {
    $ws = Get-LeftoverRimssWindows
    $tabs = @(Get-MdiChildren $Main | Where-Object { $_.Title -match '^(Service Repair Order|Repair Order|Service Document)' })
    if ($ws.Count -eq 0 -and $tabs.Count -eq 0) { if (((Get-Date) - $quietSince).TotalSeconds -ge $QuietSec) { return $true }; Start-Sleep -Seconds 1; continue }
    $quietSince = Get-Date
    if ($ws.Count) { foreach ($w in $ws) { Close-LeftoverRimssWindow $w } }
    else { foreach ($c in $tabs) { Write-Log "  Cleanup: closing tab '$($c.Title)'" 'WARN'; Close-WindowGracefully $c.Hwnd } }
    Start-Sleep -Seconds 3
  }
  return ((Get-LeftoverRimssWindows).Count -eq 0)
}
$tops = @(Get-ProcessTopWindows $proc.Id | Where-Object { $_.Hwnd -ne $Main -and $_.W -gt 60 -and $_.H -gt 40 })
$idleS = [int]([RimssNative]::IdleMs() / 1000)
if ($tops.Count -and -not $PreflightOnly -and $idleS -ge 60) {
  $desc = ($tops | ForEach-Object { "'$($_.Title)' ($($_.W)x$($_.H))" }) -join ', '
  Save-Shot 'preflight_leftovers_before_cleanup' | Out-Null
  Write-Log "RIMSS has leftover window(s) open: $desc. PC idle $idleS s - closing them (Cancel/No/Close only)." 'WARN'
  [void](Clear-RimssLeftovers -MaxSec 40 -QuietSec 6)
  $tops = @(Get-ProcessTopWindows $proc.Id | Where-Object { $_.Hwnd -ne $Main -and $_.W -gt 60 -and $_.H -gt 40 })
  if (-not $tops.Count) { Write-Log 'Leftover windows closed - continuing.' }
}
if ($tops.Count) {
  $desc = ($tops | ForEach-Object { "'$($_.Title)' ($($_.W)x$($_.H))" }) -join ', '
  Save-Shot 'preflight_extra_windows' | Out-Null
  Exit-Run 13 'RimssBusy' "RIMSS already has another window/dialog open: $desc. Not touching it."
}
$openTabs = Get-MdiChildren $Main
Write-Log ("Open RIMSS tabs: {0}" -f (($openTabs | ForEach-Object { $_.Title }) -join ' | '))
$unsaved = @($openTabs | Where-Object { $_.Title -match '^(POS|Service) Document' })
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
  # (11/3/2026) sweep for anything left or appearing late (e.g. 'Print Now' after the 20 s wait) so the next invoice/day is not blocked
  if (-not (Clear-RimssLeftovers -MaxSec 45 -QuietSec 9)) {
    Save-Shot 'unwind_still_blocked' | Out-Null
    throw "RIMSS still has a dialog open after cleanup: $(((Get-LeftoverRimssWindows) | ForEach-Object { "'$($_.Title)'" }) -join ', ')"
  }
}

# ---------------------------------------------------------------- print preview -> file
function Find-ExportMenuItem($AnchorX, $AnchorY, [string]$Format) {
  # (11/18/2026) the Export menu drops to the LEFT of the toolbar button (it is on the far right of the preview).
  # A narrow strip starting 60 px left of the button mostly sees the descriptions, not 'CSV File' / 'PDF File'.
  $x = [Math]::Max(0, $AnchorX - 450); $y = [Math]::Max(0, $AnchorY - 10)
  $lines = $null
  try { $lines = Get-OcrOfRect -X $x -Y $y -W 600 -H 650 -Scale 2.5 } catch { return $null }
  if (-not $lines) { return $null }
  Write-Log ("DIAG Export menu OCR: " + (($lines | ForEach-Object { $_.Text }) -join ' | '))
  if ($Format -eq 'CSV') {
    foreach ($pat in @('CSV File', 'CSV', 'Comma Separated( Values)?( Text)?')) {
      $hit = Find-OcrText $lines $pat | Select-Object -First 1
      if ($hit) { Write-Log "Export menu item for CSV: '$($hit.Text)' at $($hit.CX),$($hit.CY)"; return $hit } }
    $xlsx = Find-OcrText $lines 'XLSX File' | Select-Object -First 1
    if ($xlsx) { $hit = [pscustomobject]@{ CX = $xlsx.CX; CY = $xlsx.CY + 44; Text = 'CSV File (below XLSX File)' }; Write-Log "CSV File located relative to XLSX File at $($hit.CX),$($hit.CY)"; return $hit }
    $tf = Find-OcrText $lines 'Text File' | Select-Object -First 1
    if ($tf) { $hit = [pscustomobject]@{ CX = $tf.CX; CY = $tf.CY - 44; Text = 'CSV File (above Text File)' }; Write-Log "CSV File located relative to Text File at $($hit.CX),$($hit.CY)"; return $hit }
  } else {
    $hit = Find-OcrText $lines 'PDF File' | Select-Object -First 1
    if (-not $hit) {   # PDF File is first and often highlighted (orange), which OCR can miss; it sits one row (44 px) above HTML File
      $h = Find-OcrText $lines 'HTML File' | Select-Object -First 1
      if ($h) { $hit = [pscustomobject]@{ CX = $h.CX; CY = $h.CY - 44; Text = 'PDF File (above HTML File)' }; Write-Log "PDF File located relative to HTML File at $($hit.CX),$($hit.CY)" } }
    if ($hit) { return $hit }
  }
  return $null
}
function Export-Preview($Preview, [ValidateSet('PDF', 'CSV')][string]$Format, [string]$Path) {

  if (Test-Path -LiteralPath $Path) { Remove-Item -LiteralPath $Path -Force }
  if (-not (Set-Foreground $Preview.Hwnd)) { throw 'Could not bring the print preview to the front.' }
  $m = Wait-Until -TimeoutSec 20 -Condition { Find-OcrText (Get-RectOcr $Preview.Hwnd -Top 0 -Height 140) 'Export( To)?' | Select-Object -First 1 }
  if (-not $m) { Save-Shot 'export_button_missing' | Out-Null; throw "'Export To' button not found in the print preview." }
  $before = Get-RimssTop
  Click-OcrTarget $m 'Export To'
  $itemPattern = if ($Format -eq 'PDF') { 'PDF File' } else { 'CSV File' }
  $item = Find-MenuItem $before $itemPattern $m.CX ($m.CY + 10)
  if (-not $item) { $item = Find-ExportMenuItem $m.CX $m.CY $Format }
  if (-not $item) { Save-Shot 'export_menu' | Out-Null; Send-Keys '{ESC}' 'close export menu'; throw "'$itemPattern' not found in the Export menu." }
  $before = Get-RimssTop
  Click-OcrTarget $item $(if ($item.Text) { $item.Text } else { $itemPattern })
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
function Open-CustomerSalesReportViaMenu {
  Write-Log 'Opening Reports > Customers > Customer Sales Report'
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
  return $child
}
function Open-CustomerSalesReport {
  $tabs = Get-OpenMdiTitles
  if ($tabs.Count) { Write-Log ("Open RIMSS document tabs: " + ($tabs -join ' | ')) }
  $child = Get-ReportChild
  if ($child) {
    Write-Log 'Customer Sales Report tab is already open - activating it.'
    Invoke-MdiActivate $child.Hwnd
    Start-Sleep -Milliseconds 400
    if (-not (Test-CustomerSalesReportReady $child)) {
      $tab = Find-OcrText (Get-RectOcr $Main -Top 45 -Height 30) 'Customer Sales Report' | Select-Object -First 1
      if ($tab) { Click-OcrTarget $tab 'Customer Sales Report tab'; Start-Sleep -Milliseconds 600 }
    }
    if (-not (Test-CustomerSalesReportReady $child)) {
      Write-Log 'The Customer Sales Report tab is open but Period / Fetch / Custom Date Range are not visible - it may be a different report. Navigating via the Reports menu.' 'WARN'
      try { Send-Keys '{ESC}{ESC}' 'close any open menu' } catch { }
      $child = Open-CustomerSalesReportViaMenu
    }
  } else {
    Write-Log 'Customer Sales Report tab not open - opening Reports > Customers > Customer Sales Report'
    $child = Open-CustomerSalesReportViaMenu
  }
  $fetch = Wait-Until -TimeoutSec 10 -Condition { Find-Control $child.Hwnd '^Fetch$' | Where-Object { $_.W -gt 20 -and $_.L -ge 0 -and $_.T -ge 0 } | Select-Object -First 1 }
  if (-not $fetch) {
    $tab = Find-OcrText (Get-RectOcr $Main -Top 45 -Height 30) 'Customer Sales Report' | Select-Object -First 1
    if ($tab) { Click-OcrTarget $tab 'Customer Sales Report tab' }
    $fetch = Wait-Until -TimeoutSec 10 -Condition { Find-Control $child.Hwnd '^Fetch$' | Where-Object { $_.W -gt 20 -and $_.L -ge 0 -and $_.T -ge 0 } | Select-Object -First 1 }
    if (-not $fetch) { throw 'Customer Sales Report is open but its Fetch button is not visible (is a different report or screen in front?).' }
  }
  if (-not (Test-CustomerSalesReportReady $child)) { throw 'Customer Sales Report tab is active but Period / Fetch / Custom Date Range were not found - refusing to continue on an unknown screen.' }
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

function Get-OpenMdiTitles {
  return @((Get-MdiChildren $Main) | ForEach-Object { if ($_.Title) { $_.Title } })
}
function Test-CustomerSalesReportReady($Child) {
  if (-not $Child) { return $false }
  try {
    $ctl = Get-ChildControls $Child.Hwnd
    $fetch = $ctl | Where-Object { $_.Text -eq 'Fetch' } | Select-Object -First 1
    $range = $ctl | Where-Object { $_.Text -eq 'Custom Date Range' } | Select-Object -First 1
    $period = $ctl | Where-Object { $_.Text -eq 'Period' } | Select-Object -First 1
    return [bool]($fetch -and $range -and $period)
  } catch { return $false }
}
function Get-PeriodComboText($Combo) {
  if (-not $Combo) { return '' }
  $bits = @()
  try { $ocr = Get-OcrAllText (Get-OcrOfRect -X $Combo.L -Y $Combo.T -W $Combo.W -H $Combo.H -Scale 3); if ($ocr) { $bits += $ocr } } catch { }
  try { $txt = [RimssNative]::TextOf($Combo.Hwnd); if ($txt) { $bits += $txt } } catch { }
  return (($bits -join ' ') -replace '\s+', ' ').Trim()
}
function Test-PeriodIsCustom([string]$Text) {
  if (-not $Text) { return $false }
  # the neighbouring group header is 'Custom Date Range' - do not treat that as the combo value
  $t = $Text -replace '(?i)custom\s+date\s+range', ''
  return [bool]($t -match '(?i)\bcustom\b')
}
function Complete-IfPeriodCustom($Combo) {
  $pt = Get-PeriodComboText $Combo
  if (-not (Test-PeriodIsCustom $pt)) { return $false }
  try { Send-Keys '{ENTER}' 'commit Period = Custom' } catch { }
  Start-Sleep -Milliseconds 400
  $pt = Get-PeriodComboText $Combo
  if (Test-PeriodIsCustom $pt) { Write-Log "Period is Custom ('$pt')."; return $true }
  return $false
}
function Find-PeriodListItem($Combo, $Before) {
  # one Find-MenuItem pass only (it already waits for a popup); then OCR the popup and the area under the combo
  $item = Find-MenuItem $Before 'Custom( Date Range)?' $Combo.L ($Combo.T + $Combo.H)
  if ($item -and $item.CY -gt ($Combo.T + 8) -and $item.Text -notmatch '(?i)date\s*range') { return $item }
  $lines = @()
  $newWins = @()
  try { $seen = @($Before | ForEach-Object { [int64]$_.Hwnd }); $newWins = @(Get-RimssTop | Where-Object { $seen -notcontains [int64]$_.Hwnd -and $_.W -ge 40 -and $_.H -ge 40 }) } catch { }
  foreach ($w in $newWins) { try { $lines += Get-OcrOfWindow -Hwnd $w.Hwnd -Scale 2.5 } catch { } }
  $x = [Math]::Max(0, $Combo.L - 40); $y = [Math]::Max(0, $Combo.T + $Combo.H - 4)
  try { $lines += Get-OcrOfRect -X $x -Y $y -W 520 -H 800 -Scale 2.5 } catch { }
  if (-not $lines) { return $null }
  Write-Log ("DIAG Period list OCR: " + ((@($lines) | ForEach-Object { $_.Text }) -join ' | '))
  foreach ($pat in @('(?i)^Custom$', '(?i)Custom Range', '(?i)^Custom\b')) {
    $hit = Find-OcrText $lines $pat | Where-Object { $_.CY -gt ($Combo.T + 8) -and $_.Text -notmatch '(?i)date\s*range' } | Select-Object -First 1
    if ($hit) { return $hit } }
  return $null
}
function Set-PeriodCustom($Ctl) {
  # (11/19/2026) 'Custom' is the first Period item. A missed dropdown OCR must not press Esc after
  # arrow keys have already landed on Custom (today's 11:35 run did exactly that and then failed).
  if (-not $Ctl.PeriodCombo) { Write-Log 'Period combo was not found - will type From/To dates directly if those boxes are enabled.' 'WARN'; return }
  $combo = $Ctl.PeriodCombo
  $pt = Get-PeriodComboText $combo
  if (Test-PeriodIsCustom $pt) { Write-Log "Period is already Custom ('$pt')."; return }
  Write-Log "Period shows '$pt' - switching to Custom"
  $before = Get-RimssTop
  Invoke-Click -X ($combo.L + $combo.W - 8) -Y $combo.CY -Why 'Period dropdown arrow'
  Start-Sleep -Milliseconds 900
  $item = Find-PeriodListItem $combo $before
  if ($item) {
    Click-OcrTarget $item 'Period = Custom'
    $script:OpenedWindows.Clear(); Start-Sleep -Milliseconds 800
    if (Complete-IfPeriodCustom $combo) { return } }
  if (Complete-IfPeriodCustom $combo) { return }
  Save-Shot 'period_dropdown_open' | Out-Null   # full virtual screen so a DevExpress popup is visible (main-window shots miss it)
  try { Send-Keys '{HOME}' 'Period list: first item (Custom)'; Start-Sleep -Milliseconds 400 } catch { }
  if (Complete-IfPeriodCustom $combo) { return }
  Invoke-Click -X ($combo.L + 16) -Y $combo.CY -Why 'Period combo text (typeahead)'
  Start-Sleep -Milliseconds 250
  try { Send-Keys '^a' 'select Period text'; Send-Text 'Custom' 'Period typeahead'; Start-Sleep -Milliseconds 400 } catch { }
  if (Complete-IfPeriodCustom $combo) { return }
  try { Send-Keys '{ENTER}' 'commit typed Period'; Start-Sleep -Milliseconds 400 } catch { }
  if (Complete-IfPeriodCustom $combo) { return }
  for ($k = 0; $k -lt 20; $k++) {
    Send-Keys '{UP}' 'Period list: previous item'
    Start-Sleep -Milliseconds 200
    if (Complete-IfPeriodCustom $combo) { return } }
  Invoke-Click -X ($combo.L + $combo.W - 8) -Y $combo.CY -Why 'Period dropdown arrow (retry)'
  Start-Sleep -Milliseconds 500
  try { Send-Keys '{HOME}' 'Period list: first item (Custom)'; Start-Sleep -Milliseconds 300 } catch { }
  if (Complete-IfPeriodCustom $combo) { return }
  Save-Shot 'period_dropdown_top' | Out-Null
  $pt = Get-PeriodComboText $combo
  try { Send-Keys '{ESC}' 'close Period dropdown' } catch { }
  throw "Could not set Period to Custom (it still shows '$pt'). Dropdown OCR, typeahead, Home, and arrow keys all failed."
}

# ---------------------------------------------------------------- grid reading
function Get-GridOcr($Grid) { return (Get-OcrOfRect -X $Grid.L -Y $Grid.T -W $Grid.W -H $Grid.H -Scale $Cfg.OcrScale) }
# Column x-ranges from the header captions; auto-filter row sits right under the header.
function Get-GridLayout($Grid, $Lines) {
  $hdrTop = $Grid.T + 25; $hdrBot = $Grid.T + 62
  # the header row moves down when the grid shows a group/layout caption: anchor on the "Invoice" caption if it is there
  $anchor = $null; foreach ($l in $Lines) { foreach ($w in $l.Words) { if ($w.Text -match '^[Il1]nvoice' -and $w.Y -ge $Grid.T -and $w.Y -le ($Grid.T + 160) -and (-not $anchor -or $w.Y -lt $anchor.Y)) { $anchor = $w } } }
  if ($anchor) { $hdrTop = $anchor.Y - 6; $hdrBot = $anchor.Y + 31 }
  $hw = @(); foreach ($l in $Lines) { foreach ($w in $l.Words) { if ($w.Y -ge $hdrTop -and $w.Y -le $hdrBot) { $hw += $w } } }
  if ($hw.Count -lt 5) { throw 'Grid column headers not found by OCR.' }
  # (10/20/2026) Captions can wrap onto two lines ('Invoice' over '#', 'Amount' over 'Account') and single-line captions
  # are then centred vertically, so words are grouped into captions by column (horizontal overlap, or a small gap on
  # the same line) instead of by line; each caption's text is its words top line first.
  $caps = @(); $cur = $null
  foreach ($w in @($hw | Sort-Object X)) {
    $join = $false
    if ($cur) {
      if ($w.X -lt ($cur.X2 - 2)) { $join = $true }   # overlaps the caption horizontally (other line of a wrapped caption)
      elseif (($w.X - $cur.X2) -lt 9 -and @($cur.Words | Where-Object { [Math]::Abs($_.Y - $w.Y) -le 6 -and ($w.X - ($_.X + $_.W)) -lt 9 }).Count) { $join = $true }   # next word on the same line
    }
    if ($join) { $cur.Words += $w; $cur.X2 = [Math]::Max($cur.X2, $w.X + $w.W) }
    else { if ($cur) { $caps += $cur }; $cur = [pscustomobject]@{ Text = ''; X = $w.X; X2 = $w.X + $w.W; Sub = ''; Words = @($w) } }
  }
  if ($cur) { $caps += $cur }
  foreach ($c in $caps) {
    $ty = ($c.Words | Measure-Object Y -Minimum).Minimum
    $top = @($c.Words | Where-Object { $_.Y -le $ty + 6 } | Sort-Object X); $rest = @($c.Words | Where-Object { $_.Y -gt $ty + 6 } | Sort-Object Y, X)
    $c.Text = (@($top | ForEach-Object { $_.Text }) -join ' ').Trim(); $c.Sub = (@($rest | ForEach-Object { $_.Text }) -join ' ').Trim()
  }
  $cols = @{}
  for ($i = 0; $i -lt $caps.Count; $i++) {
    $c = $caps[$i]; $start = $c.X - 6; $end = if ($i + 1 -lt $caps.Count) { $caps[$i + 1].X - 6 } else { $Grid.L + $Grid.W }
    $full = ($c.Text + ' ' + $c.Sub).Trim()
    $key = switch -Regex ($full) {
      '^[Il1]nvoice(\W|$)(?!.*(Date|Memo|Amount|Total|Type))' { 'Invoice'; break } '^Loca' { 'Location'; break } '^Date$' { 'Date'; break } '^Doc ?Type' { 'DocType'; break } '^Name$' { 'Name'; break }
      '^Customer Type' { 'CustomerType'; break } '^Amount Account' { 'AmountAccount'; break } '^Total Invoice' { 'TotalInvoice'; break } '^Doc ?#' { 'DocNumber'; break }
      default { $null } }
    if ($key -and -not $cols.ContainsKey($key)) { $cols[$key] = [pscustomobject]@{ Start = $start; End = $end; Caption = $full } }
  }
  $hdrBottom = ($hw | ForEach-Object { $_.Y + $_.H } | Measure-Object -Maximum).Maximum
  # (10/20/2026) find the auto-filter row by pixels: the header's bottom border line (dark) followed by the white filter
  # row. OCR misses the '#' of a wrapped 'Invoice #', so hdrBottom + 12 then lands inside the header, not the filter row.
  $filterY = $hdrBottom + 12
  try {
    $sx = [int]($Grid.L + [Math]::Min(600, $Grid.W / 3)); $sy = [int]($hdrBottom - 6)
    $bmp = [RimssNative]::CaptureScreen($sx, $sy, 1, 60)
    try {
      for ($y = 0; $y -lt 48; $y++) {
        $p = $bmp.GetPixel(0, $y)
        if (($p.R + $p.G + $p.B) -lt 450) {
          $white = 0; for ($k = $y + 1; $k -lt [Math]::Min(60, $y + 14); $k++) { $q = $bmp.GetPixel(0, $k); if ($q.R -ge 250 -and $q.G -ge 250 -and $q.B -ge 250) { $white++ } else { break } }
          if ($white -ge 10) { $filterY = $sy + $y + 10; break }
        }
      }
    } finally { $bmp.Dispose() }
  } catch { }
  return [pscustomobject]@{ Columns = $cols; HeaderBottom = $hdrBottom; FilterRowY = $filterY; DataTop = [Math]::Max($hdrBottom + 22, $filterY + 10) }
}
function Get-ExpectedInvoiceLength([string]$DocType) {   # (10/27/2026) RIMSS numbering: Service Invoice 6 digits (114xxx/204xxx), Invoice 7 digits (105xxxx)
  if ($DocType -match '^\s*Serv') { return 6 }
  if ($DocType -match '^\s*[Il1]nvoice') { return 7 }
  return 0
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
    # (10/27/2026) OCR sometimes adds a phantom trailing digit (grid border / scrollbar edge read as '1'): 10/23 service invoice
    # 114431 was read as 1144311. Service Invoices are 6 digits, regular Invoices 7. Trim one extra trailing digit to the
    # doc type's length; the opened document's own Invoice # is still checked against this number before any export.
    $expLen = Get-ExpectedInvoiceLength $o.DocType
    if ($expLen -and $o.Invoice -match '^\d+$' -and $o.Invoice.Length -eq ($expLen + 1)) { Write-Log "OCR invoice '$($o.Invoice)' ($($o.DocType)) has one digit too many - using '$($o.Invoice.Substring(0, $expLen))'." 'WARN'; $o.Invoice = $o.Invoice.Substring(0, $expLen) }
    # (10/28/2026) OCR reads the '$' sign as 's'/'S' (10/27 Lehi City 's2,773.39'): normalise money cells
    foreach ($mk in 'TotalInvoice', 'AmountAccount', 'TaxableAmount', 'SalesTax') { if ($o.Contains($mk) -and $o[$mk]) { $mv = ([string]$o[$mk]).Trim() -replace '^(\(?)\s*[sS\u00A7]\s*(?=\d)', '${1}$$'; $o[$mk] = ($mv -replace '[^\d$.,()\-]', '') } }
    if ($o.Invoice -match '^\d{5,8}$') { $out += [pscustomobject]$o }
  }
  return $out
}
function ConvertTo-GridRowsFromText([string[]]$Lines, [string]$Source) {
  $hi = -1
  for ($i = 0; $i -lt [Math]::Min(20, $Lines.Count); $i++) { if ($Lines[$i] -match 'Invoice' -and $Lines[$i] -match 'Location') { $hi = $i; break } }
  if ($hi -lt 0) { throw "Grid $Source has no recognisable header row." }
  $header = $Lines[$hi]
  $delim = if ($header -match "`t") { "`t" } else { ',' }
  $data = @($Lines[$hi..($Lines.Count - 1)] | ConvertFrom-Csv -Delimiter $delim)
  $map = @{}
  if ($data.Count) { foreach ($n in $data[0].PSObject.Properties.Name) {
      $k = switch -Regex ($n.Trim()) { '^Invoice( ?#)?$' { 'Invoice'; break } '^Location$' { 'Location'; break } '^Date$' { 'Date'; break } '^Doc ?Type$' { 'DocType'; break } '^Name$' { 'Name'; break }
        '^Customer ?Type$' { 'CustomerType'; break } '^Amount ?Account$' { 'AmountAccount'; break } '^Total ?Invoice$' { 'TotalInvoice'; break } '^Doc ?#' { 'DocNumber'; break } '^Customer ?E-?mail' { 'Email'; break } default { $null } }
      if ($k) { $map[$k] = $n } } }
  foreach ($need in 'Invoice', 'Location', 'Date', 'DocType', 'CustomerType', 'AmountAccount') { if ($data.Count -and -not $map.ContainsKey($need)) { throw "Grid $Source is missing the '$need' column (is it hidden in the layout?)." } }
  $rows = foreach ($d in $data) { $o = [ordered]@{ RowY = 0 }; foreach ($k in $map.Keys) { $o[$k] = ([string]$d.($map[$k])).Trim() }; if ($o.Invoice -match '\d') { $o.Invoice = $o.Invoice -replace '[^\d]', ''; [pscustomobject]$o } }
  Write-Log "Grid ${Source}: $(@($rows).Count) rows"
  return , @($rows)
}
function Find-ReportPrintButton($Report) {
  # (11/17/2026) the toolbar sits below the MDI tab; a 26-px band at Top 0 often misses Refresh/Print/Layouts
  foreach ($band in @(@(0, 26), @(0, 50), @(20, 50), @(0, 100), @(40, 50), @(0, 140))) {
    $tb = Get-RectOcr $Report.Hwnd -Top $band[0] -Height $band[1]
    $print = Find-OcrText $tb 'Print' | Where-Object { $_.Line -match 'Refresh' -and $_.Line -match 'Layouts' } | Select-Object -First 1
    if (-not $print) {
      $pr = Find-OcrText $tb 'Print' | Select-Object -First 1
      $rf = Find-OcrText $tb 'Refresh' | Select-Object -First 1
      $ly = Find-OcrText $tb 'Layouts' | Select-Object -First 1
      if ($pr -and $rf -and $ly) { $print = $pr } }
    if ($print) {
      Write-Log "Report toolbar Print found at $($print.CX),$($print.CY) (OCR band top=$($band[0]) height=$($band[1]))."
      return [pscustomobject]@{ Print = $print; Email = (Find-OcrText $tb 'Email Invoices' | Select-Object -First 1) } } }
  throw "Report toolbar 'Print' not found."
}
function Get-RowsViaExport($Report) {
  # (11/17/2026) the report Print preview's Export-To-CSV lists every row, so we don't have to scroll the on-screen grid
  $found = Find-ReportPrintButton $Report
  $print = $found.Print; $email = $found.Email
  if ($email -and ($email.X - ($print.X + $print.W)) -lt 40) { throw "Report 'Print' is too close to 'Email Invoices' - refusing to click." }
  $before = Get-RimssTop
  Click-OcrTarget $print 'report Print (grid preview)'
  $win = Wait-NewRimssWindow -Before $before -TimeoutSec 30 -MinW 20
  $pv = $null
  if ($win -and $win.Title -eq 'Print Now') {
    Write-Log "Report Print asked 'Print Now' - answering No (preview, never paper)."
    $b4 = Get-RimssTop
    Click-DialogButton $win 'No'
    $pv = Wait-NewRimssWindow -Before $b4 -TimeoutSec 30 -MinW 600
  } elseif ($win -and $win.W -ge 600) { $pv = $win }
  if (-not $pv) { $pv = Wait-NewRimssWindow -Before $before -TimeoutSec 20 -MinW 600 }
  if (-not $pv) { Save-Shot 'grid_preview_missing' | Out-Null; throw 'Grid print preview did not open.' }
  $csv = Join-Path $WorkDir ("grid_{0}_{1}.csv" -f $Target.ToString('yyyy-MM-dd'), (Get-Date -Format 'HHmmss'))
  try { Export-Preview $pv 'CSV' $csv }
  finally { if (Test-WindowAlive $pv.Hwnd) { Close-WindowGracefully $pv.Hwnd; [void](Wait-WindowGone $pv.Hwnd 10) } ; $script:OpenedWindows.Clear() }
  [void](Set-Foreground $Main)
  if (-not (Test-Path -LiteralPath $csv)) { throw "Grid export CSV was not written: $csv" }
  $all = Get-Content -LiteralPath $csv -Encoding UTF8
  return , (ConvertTo-GridRowsFromText $all "export $csv")
}
function Get-RowsViaClipboard($Ctl) {
  # fallback when Print-preview export is unavailable. Ctrl+A inside an in-cell editor only copies that cell/row - leave edit mode first.
  $page = Get-GridPage $Ctl
  $visible = @($page.Rows).Count
  try { [void](Set-Foreground $Main) } catch { }
  Send-Keys '{ESC}' 'leave grid cell edit'
  Start-Sleep -Milliseconds 200
  if ($page.Rows.Count) { Invoke-Click -X ($Ctl.Grid.L + 10) -Y $page.Rows[0].RowY -Why 'focus grid row indicator (not a cell editor)'; Start-Sleep -Milliseconds 250 }
  Send-Keys '{ESC}' 'leave grid cell edit'
  Start-Sleep -Milliseconds 200
  Send-Keys '^a' 'select all grid rows'
  Start-Sleep -Milliseconds 500
  Send-Keys '^c' 'copy grid rows to clipboard'
  Start-Sleep -Milliseconds 700
  $txt = $null
  try { $txt = [System.Windows.Forms.Clipboard]::GetText() } catch { throw "Could not read the clipboard after copying the grid: $($_.Exception.Message)" }
  if (-not $txt -or $txt.Trim().Length -lt 10) { throw 'Clipboard was empty after Ctrl+A / Ctrl+C on the grid.' }
  $lines = $txt -split "`r?`n"
  $got = @(ConvertTo-GridRowsFromText $lines 'clipboard')
  if ($visible -gt 1 -and $got.Count -lt $visible) {
    throw "Clipboard copy returned $($got.Count) row(s) but $visible are visible on screen (Ctrl+A likely selected one cell or one row)." }
  return , $got
}
# Scroll the report grid by whole rows. (11/16/2026) Tries several methods, in order:
# UIA ScrollPattern, WM_VSCROLL, WM_MOUSEWHEEL (grid + child windows), a focused cell + PageDown / Down-arrow,
# a click on the vertical scrollbar, then a real mouse-wheel turn over the grid.
# Returns the method name that moved the grid, or $null if nothing moved.
function Get-GridPage($Ctl) {
  $lines = Get-GridOcr $Ctl.Grid; $lay = Get-GridLayout $Ctl.Grid $lines
  $rows = @(Read-GridRowsByOcr $Ctl.Grid $lines $lay)
  return [pscustomobject]@{ Lines = $lines; Layout = $lay; Rows = $rows; Key = (($rows | ForEach-Object { $_.Invoice }) -join ',') }
}
function Get-GridScrollHwnds($Ctl) {
  $hs = New-Object System.Collections.ArrayList
  [void]$hs.Add($Ctl.Grid.Hwnd)
  foreach ($c in @(Get-ChildControls $Ctl.Grid.Hwnd)) {
    if ($c.H -ge 80 -or ($c.W -le 24 -and $c.H -ge 40)) { [void]$hs.Add($c.Hwnd) } }
  return @($hs)
}
function Focus-GridDataCell($Ctl, $Page) {
  $rows = $Page.Rows
  if (-not $rows.Count) { return }
  $inv = $Page.Layout.Columns['Invoice']; $cx = if ($inv) { [int](($inv.Start + $inv.End) / 2) } else { $Ctl.Grid.L + 60 }
  # prefer a fully on-screen row so the click does not land on the footer
  $target = if ($rows.Count -ge 2) { $rows[$rows.Count - 2] } else { $rows[0] }
  try { [void](Set-Foreground $Main) } catch { }
  Invoke-Click -X $cx -Y $target.RowY -Why 'focus a grid data cell'; Start-Sleep -Milliseconds 250
}
function Send-GridWheel($Ctl, [int]$Notches) {   # $Notches > 0 scrolls down
  $x = $Ctl.Grid.L + [int]($Ctl.Grid.W / 2); $y = $Ctl.Grid.T + [int]($Ctl.Grid.H / 2)
  $delta = if ($Notches -gt 0) { -120 } else { 120 }
  $w = [IntPtr]([int64](($delta -band 0xFFFF) * 65536))
  $l = [IntPtr]([int64]((($y -band 0xFFFF) * 65536) + ($x -band 0xFFFF)))
  $res = [IntPtr]::Zero
  $hwnds = Get-GridScrollHwnds $Ctl
  for ($k = 0; $k -lt [Math]::Abs($Notches); $k++) {
    foreach ($h in $hwnds) {
      [void][RimssNative]::SendMessageTimeout($h, 0x020A, $w, $l, 2, 2000, [ref]$res)
      [void][RimssNative]::PostMessage($h, 0x020A, $w, $l) }
    Start-Sleep -Milliseconds 60 }
}
function Send-GridVScroll($Ctl, [int]$PageDowns = 1) {
  foreach ($h in (Get-GridScrollHwnds $Ctl)) {
    for ($i = 0; $i -lt $PageDowns; $i++) { [void][RimssNative]::PostMessage($h, 0x0115, [IntPtr]3, [IntPtr]::Zero) }  # WM_VSCROLL SB_PAGEDOWN
    for ($i = 0; $i -lt 4; $i++) { [void][RimssNative]::PostMessage($h, 0x0115, [IntPtr]1, [IntPtr]::Zero) } }        # SB_LINEDOWN
}
function Invoke-GridUiaScroll($Ctl) {
  try {
    $AE = [System.Windows.Automation.AutomationElement]
    $root = $AE::FromHandle($Ctl.Grid.Hwnd)
    if (-not $root) { return $false }
    $list = New-Object System.Collections.ArrayList
    [void]$list.Add($root)
    foreach ($el in $root.FindAll([System.Windows.Automation.TreeScope]::Descendants, [System.Windows.Automation.Condition]::TrueCondition)) { [void]$list.Add($el) }
    foreach ($el in $list) {
      $obj = $null
      if (-not $el.TryGetCurrentPattern([System.Windows.Automation.ScrollPattern]::Pattern, [ref]$obj)) { continue }
      $sp = [System.Windows.Automation.ScrollPattern]$obj
      if (-not $sp.Current.VerticallyScrollable) { continue }
      $before = $sp.Current.VerticalScrollPercent
      $sp.Scroll([System.Windows.Automation.ScrollAmount]::NoAmount, [System.Windows.Automation.ScrollAmount]::LargeIncrement)
      Write-Log ("UIA ScrollPattern: VerticalScrollPercent {0:N1} -> {1:N1}" -f $before, $sp.Current.VerticalScrollPercent)
      return $true }
    return $false
  } catch { Write-Log "UIA ScrollPattern: $($_.Exception.Message)" 'WARN'; return $false }
}
function Click-GridScrollbar($Ctl) {
  $bar = @(Get-ChildControls $Ctl.Grid.Hwnd) | Where-Object { $_.W -le 28 -and $_.H -ge 80 -and $_.L -ge ($Ctl.Grid.L + $Ctl.Grid.W - 36) } | Sort-Object H -Descending | Select-Object -First 1
  if (-not $bar) {
    try {
      $AE = [System.Windows.Automation.AutomationElement]
      $root = $AE::FromHandle($Ctl.Grid.Hwnd)
      $cond = New-Object System.Windows.Automation.PropertyCondition($AE::ControlTypeProperty, [System.Windows.Automation.ControlType]::ScrollBar)
      foreach ($el in $root.FindAll([System.Windows.Automation.TreeScope]::Descendants, $cond)) {
        $r = $el.Current.BoundingRectangle
        if ($r.Width -le 28 -and $r.Height -ge 80) { $bar = [pscustomobject]@{ L = [int]$r.X; T = [int]$r.Y; W = [int]$r.Width; H = [int]$r.Height }; break } }
    } catch { } }
  if (-not $bar) { return $false }
  $x = [int]($bar.L + $bar.W / 2)
  $yDown = [int]($bar.T + $bar.H - [Math]::Min(10, [Math]::Max(4, $bar.W / 2)))
  Invoke-Click -X $x -Y $yDown -Why 'grid scrollbar down-arrow'
  Start-Sleep -Milliseconds 200
  $yShaft = [int]($bar.T + $bar.H * 0.85)
  if ([Math]::Abs($yShaft - $yDown) -gt 8) { Invoke-Click -X $x -Y $yShaft -Why 'grid scrollbar shaft' }
  return $true
}
function Move-GridDown($Ctl, $Page, [string]$Prefer) {
  $rows = $Page.Rows; $n = [Math]::Max(1, [int][Math]::Floor(($rows.Count - 2) / 3))   # ~3 rows per notch, keep 2 rows of overlap
  $methods = @('uiascroll', 'vscrollmsg', 'wheelmsg', 'clickpgdn', 'clickdown', 'scrollbar', 'realwheel')
  if ($Prefer) { $methods = @($Prefer) + @($methods | Where-Object { $_ -ne $Prefer }) }
  :nextMethod foreach ($m in $methods) {
    switch ($m) {
      'uiascroll' { if (-not (Invoke-GridUiaScroll $Ctl)) { Write-Log "Grid scroll 'uiascroll' had no scrollable UIA pattern."; continue nextMethod } }
      'vscrollmsg' { Send-GridVScroll $Ctl 1 }
      'wheelmsg' { Send-GridWheel $Ctl $n }
      'clickpgdn' {
        Focus-GridDataCell $Ctl $Page
        $last = $rows[$rows.Count - 1]
        $inv = $Page.Layout.Columns['Invoice']; $cx = if ($inv) { [int](($inv.Start + $inv.End) / 2) } else { $Ctl.Grid.L + 60 }
        Invoke-Click -X $cx -Y $last.RowY -Why 'focus grid on the last visible row (single click)'; Start-Sleep -Milliseconds 300
        Send-Keys '{PGDN}' 'next grid page' }
      'clickdown' {
        Focus-GridDataCell $Ctl $Page
        $last = $rows[$rows.Count - 1]
        $inv = $Page.Layout.Columns['Invoice']; $cx = if ($inv) { [int](($inv.Start + $inv.End) / 2) } else { $Ctl.Grid.L + 60 }
        Invoke-Click -X $cx -Y $last.RowY -Why 'focus grid on the last visible row for Down-arrow'; Start-Sleep -Milliseconds 250
        $downs = [Math]::Max(8, [int]($rows.Count / 2))
        Send-Keys "{DOWN $downs}" 'next grid rows' }
      'scrollbar' { if (-not (Click-GridScrollbar $Ctl)) { Write-Log "Grid scroll 'scrollbar' - no vertical scrollbar control found."; continue nextMethod } }
      'realwheel' {
        Assert-NoUserActivity 'grid wheel'
        $gx = $Ctl.Grid.L + [int]($Ctl.Grid.W / 2); $gy = $Ctl.Grid.T + [int]($Ctl.Grid.H / 2)
        if ([RimssNative]::PidAtPoint($gx, $gy) -ne $script:GuardPid -and $script:GuardPid -ne 0) { Write-Log "Grid scroll 'realwheel' skipped - point $gx,$gy is not the RIMSS process."; continue nextMethod }
        [void][RimssNative]::SetCursorPos($gx, $gy); Start-Sleep -Milliseconds 120
        for ($k = 0; $k -lt $n; $k++) { [RimssNative]::mouse_event(0x0800, 0, 0, [uint32]4294967176, [UIntPtr]::Zero); Start-Sleep -Milliseconds 60 }   # -120
        Register-OwnInput }
    }
    Start-Sleep -Milliseconds 900
    $p2 = Get-GridPage $Ctl
    if ($p2.Key -and $p2.Key -ne $Page.Key) { Write-Log "Grid scrolled with '$m'."; return [pscustomobject]@{ Method = $m; Page = $p2 } }
    Write-Log "Grid scroll '$m' did not change the visible rows."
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
  Write-Log 'Amount Account grid filter not confirmed - removed it; reading the full list and applying the Amount Account >= $0.01 rule in code (normal, nothing for Kelly to do).'
  return $false
}
# ---------------------------------------------------------------- Amount Account column fallback (rewritten 10/19/2026)
# A freshly opened Customer Sales Report has no "Amount Account" column (RIMSS restarted 10/14, so Kelly's set-up tab
# was gone, and there is no saved layout "Odin"). The column is added from the grid's Column Chooser.
# Evidence this is built on:
#  * 10/19 runs (logs\run_20261019_170903 .. _171325): right-click on the 'Invoice #' caption at 416,280 (the header row
#    is y 267-298 in 20261019_171402_033_run_failed.png); 'Column Chooser' never appeared in the 420x420 area under the
#    click and no popup window was detected. The same OCR re-run on the 10/9 menu screenshot
#    (20261009_085528_185_diag_header_menu.png) finds 'Column Chooser' at scales 2.0/2.5/3.0, so OCR was not the
#    problem - that right-click did not bring up the column menu.
#  * 10/9 diag (work\diag_cols.ps1): right-click on the 'Taxable Amount' caption opened the DevExpress column menu
#    (... Hide This Column, Column Chooser, Best Fit ...); Column Chooser opened a 'Customization' window (bottom right,
#    'Search for a column...' box) listing 'Amount Account' (20261009_085530_251_diag_chooser.png).
#  * 20261009_085508_074_diag_header_menu.png: right-click just above the header row = group-panel menu
#    (Full Expand / Full Collapse / Clear Grouping / Hide Group By Box), not the column menu.
#  * 20261009_085533_725_diag_after_add.png: a drop above the header row lands in the group-by box;
#    20261009_085608_811_diag_after_ungroup.png: dragging that chip onto the 'Customer Type' caption fixes it.
# So: try several captions (Taxable Amount first, as proven), screenshot + log every menu that opens, find the item by
# its text or by its neighbours, use the chooser's search box if needed, drop mid-header, and undo an accidental group-by.
function Find-ColumnChooserInLines($Lines) {
  foreach ($ln in @($Lines)) {
    # whole menu line only (optionally after an icon glyph), so grid rows such as customer names can't match
    if ($ln.Text.Trim() -match '(?i)^(\S{1,3}\s+)?(Show\s+)?(C[o0]lumn\s*Ch[o0]{2}s[e3]r|Ch[o0]{2}se\s*C[o0]lumns?|Customi[sz](e|ation)(\s*(Form|C[o0]lumns))?)\.{0,3}$') {
      $w = @($ln.Words | Where-Object { $_.Text -match '(?i)^(Show|C[o0]lumn|Ch[o0]{2}se|Customi)' }) | Select-Object -First 1
      if (-not $w) { $w = $ln.Words[0] }
      return [pscustomobject]@{ CX = [int]($w.X + [Math]::Min(20, [int]($w.W / 2))); CY = [int]($w.Y + $w.H / 2); How = "item text '$($ln.Text)'" }
    }
  }
  # by neighbours: 'Column Chooser' sits between 'Hide This Column' and 'Best Fit' (10/9 menu: 24 px apart each)
  $hide = @($Lines | Where-Object { $_.Text -match '(?i)^Hide\s*This\s*C[o0]lumn$' }) | Select-Object -First 1
  $best = @($Lines | Where-Object { $_.Text -match '(?i)^Best\s*Fit$' }) | Select-Object -First 1
  if ($hide -and $best) {
    $y1 = $hide.Y + $hide.H / 2; $y2 = $best.Y + $best.H / 2; $gap = $y2 - $y1
    if ($gap -ge 36 -and $gap -le 64 -and [Math]::Abs($hide.X - $best.X) -le 10) {
      return [pscustomobject]@{ CX = [int]($hide.X + 20); CY = [int](($y1 + $y2) / 2); How = "between 'Hide This Column' and 'Best Fit'" } }
  }
  return $null
}
function Test-GroupPanelMenu($Lines) { return [bool](@($Lines | Where-Object { $_.Text -match '(?i)Full\s*(Expand|Collapse)|Clear\s*Grouping' }).Count) }
function Find-AmountAccountInLines($Lines) {
  $ln = @($Lines | Where-Object { $_.Text -match '(?i)^Am[o0]unt\s*Acc[o0]unt$' }) | Select-Object -First 1
  if (-not $ln) { return $null }
  return [pscustomobject]@{ X = $ln.X; Y = $ln.Y; W = $ln.W; H = $ln.H; CX = [int]($ln.X + $ln.W / 2); CY = [int]($ln.Y + $ln.H / 2) }
}
function Get-HeaderAnchor($Grid, $Lines) {   # the 'Invoice #' caption word (top line of the header row), as in Get-GridLayout
  $hdr = $null
  foreach ($l in $Lines) { foreach ($w in $l.Words) { if ($w.Text -match '^[Il1]nvoice' -and $w.Y -ge $Grid.T -and $w.Y -le ($Grid.T + 160) -and (-not $hdr -or $w.Y -lt $hdr.Y)) { $hdr = $w } } }
  return $hdr
}
function Invoke-GridDrag([int]$SX, [int]$SY, [int]$TX, [int]$TY, [string]$Why) {
  Assert-NoUserActivity $Why
  if ([RimssNative]::PidAtPoint($SX, $SY) -ne $script:GuardPid) { throw "Drag start for '$Why' is not on RIMSS." }
  if ([RimssNative]::PidAtPoint($TX, $TY) -ne $script:GuardPid) { throw "Drop point for '$Why' is not on RIMSS." }
  Write-Log "Drag ($SX,$SY) -> ($TX,$TY) $Why"
  [void][RimssNative]::SetCursorPos($SX, $SY); Start-Sleep -Milliseconds 200
  [RimssNative]::mouse_event(2, 0, 0, 0, [UIntPtr]::Zero); Start-Sleep -Milliseconds 250
  for ($k = 1; $k -le 25; $k++) { [void][RimssNative]::SetCursorPos([int]($SX + ($TX - $SX) * $k / 25), [int]($SY + ($TY - $SY) * $k / 25)); Start-Sleep -Milliseconds 35 }
  Start-Sleep -Milliseconds 400; [RimssNative]::mouse_event(4, 0, 0, 0, [UIntPtr]::Zero); Register-OwnInput; Start-Sleep -Milliseconds 900
}
# Right-click column captions until one shows the column menu with 'Column Chooser'; returns the Customization window.
function Open-ColumnChooser($Ctl, $Lines, $Hdr) {
  $open = Get-RimssTop | Where-Object { $_.Title -match '(?i)^Customi[sz]ation' } | Select-Object -First 1
  if ($open) { Write-Log 'The Column Chooser (Customization) window is already open.'; return $open }
  $row1 = @(); foreach ($l in $Lines) { foreach ($w in $l.Words) { if ([Math]::Abs($w.Y - $Hdr.Y) -le 4) { $row1 += $w } } }
  $targets = New-Object System.Collections.ArrayList
  foreach ($p in @(@('Taxable Amount', '^Taxable$'), @('Invoice #', '^Invoice'), @('Date', '^Date$'), @('Name', '^Name$'), @('Location', '^Loca'))) {
    $w = @($row1 | Where-Object { $_.Text -match $p[1] } | Sort-Object X) | Select-Object -First 1
    if ($w) { [void]$targets.Add([pscustomobject]@{ Name = $p[0]; X = [int]($w.X + $w.W / 2); Y = [int]($Hdr.Y + $Hdr.H / 2 + 4) }) }
  }
  $band = @(); foreach ($l in $Lines) { foreach ($w in $l.Words) { if ($w.Y -ge ($Hdr.Y - 6) -and $w.Y -le ($Hdr.Y + 31)) { $band += $w } } }   # both caption lines
  $lastX = ($band | ForEach-Object { $_.X + $_.W } | Measure-Object -Maximum).Maximum
  if ($lastX -and ($Ctl.Grid.L + $Ctl.Grid.W - 40) -gt ($lastX + 60)) { [void]$targets.Add([pscustomobject]@{ Name = 'empty header area'; X = [int]($lastX + 50); Y = [int]($Hdr.Y + $Hdr.H / 2 + 4) }) }
  $scr = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
  foreach ($t in $targets) {
    $before = Get-RimssTop
    Invoke-Click -X $t.X -Y $t.Y -Right -Why "column header menu ($($t.Name))"
    Start-Sleep -Milliseconds 900
    $hit = $null; $seen = @(); $sw = [Diagnostics.Stopwatch]::StartNew()
    while (-not $hit -and $sw.Elapsed.TotalSeconds -lt 5) {
      $rects = New-Object System.Collections.ArrayList
      $pop = Get-RimssTop | Where-Object { @($before | ForEach-Object { [int64]$_.Hwnd }) -notcontains [int64]$_.Hwnd -and $_.W -ge 60 -and $_.H -gt 20 } | Select-Object -First 1
      if ($pop) { [void]$rects.Add(@([Math]::Max($scr.X, $pop.L), [Math]::Max($scr.Y, $pop.T), $pop.W, $pop.H)) }
      $rx = [Math]::Max($scr.X, $t.X - 450); $ry = [Math]::Max($scr.Y, $t.Y - 40)
      [void]$rects.Add(@($rx, $ry, ([Math]::Min($scr.Right, $t.X + 450) - $rx), ([Math]::Min($scr.Bottom, $t.Y + 480) - $ry)))
      foreach ($r in $rects) {
        if ($r[2] -lt 20 -or $r[3] -lt 20) { continue }
        foreach ($sc in 2.0, 2.5) { $seen = Get-OcrOfRect -X $r[0] -Y $r[1] -W ([Math]::Min($r[2], $scr.Right - $r[0])) -H ([Math]::Min($r[3], $scr.Bottom - $r[1])) -Scale $sc; $hit = Find-ColumnChooserInLines $seen; if ($hit) { break } }
        if ($hit) { break }
      }
      if (-not $hit) { Start-Sleep -Milliseconds 300 }
    }
    if ($hit) {
      Write-Log "Column Chooser found in the menu from '$($t.Name)' ($($hit.How))."
      $b2 = Get-RimssTop
      Invoke-Click -X $hit.CX -Y $hit.CY -Why 'Column Chooser'
      $win = Wait-Until -TimeoutSec 8 -Condition { Get-RimssTop | Where-Object { $_.Title -match '(?i)Customi|Column' -and @($b2 | ForEach-Object { [int64]$_.Hwnd }) -notcontains [int64]$_.Hwnd } | Select-Object -First 1 }
      if (-not $win) { $win = Get-RimssTop | Where-Object { $_.Title -match '(?i)^Customi[sz]ation' } | Select-Object -First 1 }
      if ($win) { Write-Log "Column Chooser window open: '$($win.Title)' $($win.W)x$($win.H) at $($win.L),$($win.T)"; return $win }
      Save-Shot "column_chooser_no_window_$($t.Name)" | Out-Null
      Write-Log "Clicked 'Column Chooser' (menu from '$($t.Name)') but no Customization window appeared." 'WARN'
      try { Send-Keys '{ESC}' 'close menu' } catch { }; Start-Sleep -Milliseconds 600
      continue
    }
    Save-Shot "header_menu_$($t.Name)" | Out-Null      # evidence: what the right-click actually showed
    $txt = (@($seen | Select-Object -First 18 | ForEach-Object { $_.Text }) -join ' | ')
    $kind = if (Test-GroupPanelMenu $seen) { 'the group-panel menu (click landed above the header row)' } elseif ($seen.Count) { 'no Column Chooser item' } else { 'no menu text' }
    Write-Log "Right-click on '$($t.Name)' at $($t.X),$($t.Y): $kind. Screen text there: $txt" 'WARN'
    try { Send-Keys '{ESC}' 'close menu' } catch { }; Start-Sleep -Milliseconds 700
  }
  return $null
}
function Add-AmountAccountColumn($Ctl) {
  $lines = Get-GridOcr $Ctl.Grid; $lay = Get-GridLayout $Ctl.Grid $lines
  $hdr = Get-HeaderAnchor $Ctl.Grid $lines
  $ct = $lay.Columns['CustomerType']
  if (-not $hdr -or -not $ct) { throw "Cannot add the Amount Account column: header row or 'Customer Type' column not found." }
  $hy = [int]($hdr.Y + $hdr.H / 2 + 4)            # inside the header row (a drop above it goes to the group-by box)
  $win = Open-ColumnChooser $Ctl $lines $hdr
  if (-not $win) { throw "Could not open the Column Chooser from any column header (see the header_menu_* screenshots in logs\screenshots)." }
  try {
    $r = [RimssNative]::RectOf($win.Hwnd)
    $aa = $null
    foreach ($sc in 2.5, 2.0, 3.0) { $aa = Find-AmountAccountInLines (Get-OcrOfRect -X $r.L -Y $r.T -W ($r.R - $r.L) -H ($r.B - $r.T) -Scale $sc); if ($aa) { break } }
    if (-not $aa) {   # not in view: type it into the chooser's 'Search for a column...' box
      $cl = Get-OcrOfRect -X $r.L -Y $r.T -W ($r.R - $r.L) -H ($r.B - $r.T) -Scale 2.5
      $sb = Find-OcrText $cl '(?i)Search\b.*' | Select-Object -First 1
      if ($sb) {
        Invoke-Click -X ([int]($sb.X + 30)) -Y $sb.CY -Why 'Column Chooser search box'
        Send-Keys '^a' 'select search text'; Send-Text 'Amount Account' 'column search'; Start-Sleep -Milliseconds 1200
        $r = [RimssNative]::RectOf($win.Hwnd)
        $aa = Find-AmountAccountInLines (Get-OcrOfRect -X $r.L -Y $r.T -W ($r.R - $r.L) -H ($r.B - $r.T) -Scale 2.5)
        if ($aa -and $aa.Y -le ($sb.Y + 4)) { $aa = $null }   # that was the search box text itself
        if (-not $aa) { $aa = @(Get-OcrOfRect -X $r.L -Y ($sb.Y + $sb.H + 6) -W ($r.R - $r.L) -H ([Math]::Max(30, $r.B - $sb.Y - $sb.H - 6)) -Scale 2.5 | Where-Object { $_.Text -match '(?i)^Am[o0]unt\s*Acc' }) | Select-Object -First 1
          if ($aa) { $aa = [pscustomobject]@{ X = $aa.X; Y = $aa.Y; W = $aa.W; H = $aa.H; CX = [int]($aa.X + $aa.W / 2); CY = [int]($aa.Y + $aa.H / 2) } } }
      }
    }
    if (-not $aa) { Save-Shot 'column_chooser_list' | Out-Null; throw "'Amount Account' is not in the Column Chooser list." }
    Invoke-GridDrag ([int]($aa.X + 15)) ([int]$aa.CY) ([int]$ct.Start + 8) $hy "'Amount Account' from the Column Chooser to the header row, left of 'Customer Type'"
  } finally { if (Test-WindowAlive $win.Hwnd) { Close-WindowGracefully $win.Hwnd; Start-Sleep -Milliseconds 600 } }
  # dropped in the group-by box instead? (10/9 diag) - drag the chip back onto the 'Customer Type' caption
  $l2 = Get-GridOcr $Ctl.Grid; $h2 = Get-HeaderAnchor $Ctl.Grid $l2
  $chip = if ($h2) { @($l2 | Where-Object { $_.Y -lt ($h2.Y - 8) -and $_.Y -gt $Ctl.Grid.T -and $_.Text -match '(?i)Am[o0]unt\s*Acc' }) | Select-Object -First 1 }
  if ($chip) {
    Write-Log "Amount Account landed in the group-by box ('$($chip.Text)') - moving it into the header row." 'WARN'
    $lay2 = Get-GridLayout $Ctl.Grid $l2; $ct2 = $lay2.Columns['CustomerType']
    if (-not $ct2) { Save-Shot 'amount_account_grouped' | Out-Null; throw "Amount Account ended up in the group-by box and 'Customer Type' could not be found to move it back." }
    Invoke-GridDrag ([int]($chip.X + 15)) ([int]($chip.Y + $chip.H / 2)) ([int]$ct2.Start + 8) ([int]($h2.Y + $h2.H / 2 + 4)) 'Amount Account chip from the group-by box to the header row'
    $l2 = Get-GridOcr $Ctl.Grid; $h2 = Get-HeaderAnchor $Ctl.Grid $l2
    $chip = if ($h2) { @($l2 | Where-Object { $_.Y -lt ($h2.Y - 8) -and $_.Y -gt $Ctl.Grid.T -and $_.Text -match '(?i)Am[o0]unt\s*Acc' }) | Select-Object -First 1 }
    if ($chip) { Save-Shot 'amount_account_grouped' | Out-Null; throw "Amount Account is still in the group-by box ('$($chip.Text)')." }
  }
  $lay3 = Get-GridLayout $Ctl.Grid $l2
  if (-not $lay3.Columns.ContainsKey('AmountAccount')) { Save-Shot 'amount_account_missing' | Out-Null; throw 'Amount Account column still not visible after adding it.' }
  foreach ($need in 'Invoice', 'Location', 'DocType', 'CustomerType', 'Name') { if (-not $lay3.Columns.ContainsKey($need)) { Save-Shot 'column_lost' | Out-Null; throw "Grid column '$need' disappeared while adding Amount Account." } }
  Write-Log 'Added the Amount Account column to the report grid.'
}
# Select Kelly's saved grid layout "Odin" (Layouts menu on the report toolbar). Returns $true if selected.
function Select-OdinLayout($Report) {
  $name = if ($Cfg.GridLayoutName) { [string]$Cfg.GridLayoutName } else { 'Odin' }
  # (10/28/2026) Kelly normally has the report open with 'Odin' already applied. If the grid header already shows every
  # column the robot needs, the layout is fine: no Layouts-menu click and no warning.
  try {
    $c0 = Get-ReportControls $Report; $l0 = Get-GridLayout $c0.Grid (Get-GridOcr $c0.Grid)
    $miss0 = @('Invoice', 'Location', 'DocType', 'CustomerType', 'AmountAccount', 'Name', 'TotalInvoice' | Where-Object { -not $l0.Columns.ContainsKey($_) })
    if (-not $miss0.Count) { Write-Log "Grid already shows all needed columns (layout '$name' or equivalent is active) - skipping the Layouts menu."; return $true }
    Write-Log "Grid is missing column(s) $($miss0 -join ', ') - selecting layout '$name'."
  } catch { Write-Log "Column check before the Layouts menu failed: $($_.Exception.Message)" }
  try {
    $tb = Get-RectOcr $Report.Hwnd -Top 0 -Height 26
    $lay = Find-OcrText $tb 'Layouts?' | Select-Object -First 1
    if (-not $lay) { Write-Log "Layouts menu not found on the report toolbar - keeping the current grid layout." 'WARN'; return $false }
    $before = Get-RimssTop
    Click-OcrTarget $lay 'Layouts menu'
    $rx = if ($name -eq 'Odin') { '(?i)(^|[^A-Za-z])[O0Q]d[il1|]n\b' } else { '(?i)' + [regex]::Escape($name) }   # (10/28/2026) OCR often reads the short word Odin as 0din/Od1n
    $item = Find-MenuItem $before $rx ([int]$lay.X) ([int]($lay.CY + 8))
    if (-not $item) { Save-Shot 'layouts_menu' | Out-Null }   # full virtual screen: the Layouts popup is not in the main-window shot
    if (-not $item) {
      try {
        Send-Text $name "layout typeahead '$name'"
        Start-Sleep -Milliseconds 400
        $vs = [System.Windows.Forms.SystemInformation]::VirtualScreen
        $item = Find-OcrText (Get-OcrOfRect -X $vs.X -Y $vs.Y -W $vs.Width -H ([Math]::Min(900, $vs.Height)) -Scale 1.5) $rx |
          Where-Object { $_.CY -ge ($lay.CY - 10) -and ($_.CY - $lay.CY) -lt 500 -and [Math]::Abs($_.CX - $lay.CX) -lt 420 } | Select-Object -First 1
      } catch { }
    }
    if (-not $item) {
      try {
        Send-Keys '{ENTER}' "accept highlighted layout '$name'"; Start-Sleep -Seconds 2
        $c1 = Get-ReportControls $Report; $l1 = Get-GridLayout $c1.Grid (Get-GridOcr $c1.Grid)
        $miss1 = @('Invoice', 'Location', 'DocType', 'CustomerType', 'AmountAccount', 'Name', 'TotalInvoice' | Where-Object { -not $l1.Columns.ContainsKey($_) })
        if (-not $miss1.Count) { Write-Log "Selected grid layout '$name' via typeahead + Enter."; return $true }
      } catch { }
      try { Send-Keys '{ESC}' 'close Layouts menu' } catch { }
      Write-Log "Layout '$name' not found in the Layouts menu (screenshot layouts_menu saved) - keeping the current grid layout; the column check below decides." 'WARN'
      return $false
    }
    Click-OcrTarget $item "layout '$name'"; Start-Sleep -Seconds 2
    Write-Log "Selected grid layout '$name'."
    return $true
  } catch { Write-Log "Could not select layout '$name': $($_.Exception.Message) - keeping the current grid layout." 'WARN'; return $false }
}# Reads every grid row. Completeness is verified: either all rows fit on one screen (blank space under the last row),
# or the grid was scrolled until a scroll method that is proven to work no longer moves it (= bottom reached).
# If that cannot be shown, $script:RowsIncomplete is set and the run ends as Partial with a clear message.
# (10/28/2026) merge one OCR page into the row list, keyed on the invoice number (screen Y is per page and repeats - not a key).
# A row whose Name OCR missed is kept when it is fully on screen and its number has the right length for its doc type.
function Test-UsableGridRow($r, $Ctl) {
  if ($r.Name) { return $true }
  if (-not ($r.Location -and $r.DocType -and $r.AmountAccount)) { return $false }
  if ($Ctl -and $r.RowY -gt ($Ctl.Grid.T + $Ctl.Grid.H - 45 - 10)) { return $false }   # half-hidden bottom row
  $el = Get-ExpectedInvoiceLength $r.DocType
  return (-not $el -or $r.Invoice.Length -eq $el)
}
function Add-GridPageRows($All, $Page, $Ctl) {
  $new = 0
  foreach ($r in $Page.Rows) {
    if (-not (Test-UsableGridRow $r $Ctl)) { continue }
    if (-not $All.Contains($r.Invoice)) { $All[$r.Invoice] = $r; $new++; if (-not $r.Name) { Write-Log "OCR row $($r.Invoice) ($($r.Location), $($r.DocType)) has no Name read - kept." 'WARN' } }
    elseif (-not $All[$r.Invoice].Name -and $r.Name) { $All[$r.Invoice] = $r }
  }
  return $new
}
function Get-GridRowGap($All, $Page) {   # returns the screen y of a hole between two rows on this page, or $null
  $ys = @($Page.Rows | Where-Object { $All.Contains($_.Invoice) } | ForEach-Object { $_.RowY } | Sort-Object)
  if ($ys.Count -lt 4) { return $null }
  $d = @(for ($i = 1; $i -lt $ys.Count; $i++) { $ys[$i] - $ys[$i - 1] }) | Sort-Object
  $pitch = $d[[int]($d.Count / 2)]; if ($pitch -lt 10) { return $null }
  for ($i = 1; $i -lt $ys.Count; $i++) { if (($ys[$i] - $ys[$i - 1]) -gt 1.6 * $pitch) { return [int]($ys[$i - 1] + $pitch) } }
  return $null
}
# (10/29/2026) every hole on the page: @{ Y; Prev; Next; Missing } (10/28 run: two holes on page 2, only the first was reported)
function Get-GridRowGaps($All, $Page) {
  $rs = @($Page.Rows | Where-Object { $All.Contains($_.Invoice) } | Sort-Object RowY)
  if ($rs.Count -lt 4) { return @() }
  $d = @(for ($i = 1; $i -lt $rs.Count; $i++) { $rs[$i].RowY - $rs[$i - 1].RowY }) | Sort-Object
  $pitch = $d[[int]($d.Count / 2)]; if ($pitch -lt 10) { return @() }
  $out = @()
  for ($i = 1; $i -lt $rs.Count; $i++) { $dy = $rs[$i].RowY - $rs[$i - 1].RowY
    if ($dy -gt 1.6 * $pitch) { $m = [Math]::Max(1, [int][Math]::Round($dy / $pitch) - 1)
      for ($j = 1; $j -le $m; $j++) { $out += [pscustomobject]@{ Y = [int]($rs[$i - 1].RowY + $j * $pitch); Prev = $rs[$i - 1].Invoice; Next = $rs[$i].Invoice; Missing = $m; Pitch = $pitch } } } }
  return $out
}
# (10/29/2026) try to settle one hole: (a) re-OCR just that row strip, upscaled, and add it if it now reads;
# (b) if the Amount Account cell on that line reads below MinAmountAccount the row can never be exported, so it is harmless.
# Returns 'read', 'zero' or $null (still unknown).
function Resolve-GridRowGap($All, $Page, $Gap, $Ctl) {
  $lay = $Page.Layout; $half = [int]([Math]::Max(8, $Gap.Pitch / 2))
  if ($Ctl) { foreach ($sc in 3.0, 4.0) {
    try { $sl = Get-OcrOfRect -X $Ctl.Grid.L -Y ($Gap.Y - $half) -W $Ctl.Grid.W -H (2 * $half) -Scale $sc
      $sr = @(Read-GridRowsByOcr $Ctl.Grid $sl $lay | Where-Object { [Math]::Abs($_.RowY - $Gap.Y) -le $half })
      $before = $All.Count; [void](Add-GridPageRows $All ([pscustomobject]@{ Lines = $sl; Layout = $lay; Rows = $sr; Key = '' }) $Ctl)
      if ($All.Count -gt $before) { Write-Log "Row near y=$($Gap.Y) read from an upscaled strip (x$sc): $(($sr | ForEach-Object { $_.Invoice }) -join ',')."; return 'read' } } catch { Write-Log "Strip re-OCR at y=$($Gap.Y) failed: $_" 'WARN' } } }
  $c = $lay.Columns['AmountAccount']
  if ($c) {
    $ws = @(foreach ($l in $Page.Lines) { foreach ($w in $l.Words) { if ([Math]::Abs(($w.Y + $w.H / 2) - $Gap.Y) -le 7 -and ($w.X + $w.W / 2) -ge $c.Start -and ($w.X + $w.W / 2) -lt $c.End) { $w } } })
    $txt = (($ws | Sort-Object X | ForEach-Object { $_.Text }) -join ' ').Trim() -replace '^(\(?)\s*[sS\u00A7]\s*(?=\d)', '${1}$$'
    if ($txt -match '\d') { $amt = ConvertFrom-Money ($txt -replace '[^\d$.,()\-]', '')
      if ($null -ne $amt -and $amt -lt [double]$Cfg.MinAmountAccount) { Write-Log "Row near y=$($Gap.Y) (between $($Gap.Prev) and $($Gap.Next)) has Amount Account '$txt' - never an export candidate, gap ignored."; return 'zero' } } }
  return $null
}
function Get-RowsViaOcr($Ctl) {
  $script:RowsIncomplete = $null; $script:RowsGap = $null
  $lines = Get-GridOcr $Ctl.Grid; $lay = Get-GridLayout $Ctl.Grid $lines
  # (10/20/2026) No saved 'Odin' layout is fine as long as the needed columns are on screen; the Column Chooser is only
  # used when Amount Account is missing, and a chooser problem is fatal only if the column is still missing afterwards.
  $needCols = 'Invoice', 'Location', 'DocType', 'CustomerType', 'AmountAccount', 'Name'
  $missingCols = @($needCols | Where-Object { -not $lay.Columns.ContainsKey($_) })
  $layoutTxt = if ($script:OdinLayout) { "layout 'Odin' selected" } else { "no 'Odin' layout - using the grid as it is" }
  if (-not $missingCols.Count) { Write-Log "All needed grid columns are visible ($layoutTxt)." }
  elseif ($missingCols -contains 'AmountAccount') {
    Write-Log "Amount Account column missing ($layoutTxt) - adding it from the Column Chooser." 'WARN'
    try { Add-AmountAccountColumn $Ctl } catch { Write-Log "Adding Amount Account reported: $($_.Exception.Message)" 'WARN' }
    $lines = Get-GridOcr $Ctl.Grid; $lay = Get-GridLayout $Ctl.Grid $lines
    $missingCols = @($needCols | Where-Object { -not $lay.Columns.ContainsKey($_) })
  }
  if ($missingCols.Count) {
    $capsSeen = (@($lay.Columns.Values | ForEach-Object { $_.Caption }) -join ' | ')
    Save-Shot 'columns_missing' $Main | Out-Null
    throw "Grid column(s) $($missingCols -join ', ') not visible on screen (OCR; $layoutTxt). Captions recognised: $capsSeen"
  }
  $loc = $lay.Columns['Location']
  Invoke-Click -X ([int](($loc.Start + $loc.End) / 2)) -Y $lay.FilterRowY -Why 'Location auto-filter cell'
  Send-Keys '^a' 'select filter text'; Send-Text $Cfg.Store 'store filter'; Send-Keys '{ENTER}' 'apply filter'; Start-Sleep -Seconds 2
  $script:AmountFiltered = $false
  if ($Cfg.UseAmountGridFilter -ne $false) { $script:AmountFiltered = Set-AmountAccountFilter $Ctl }
  $all = [ordered]@{}; $page = Get-GridPage $Ctl; $n = 0; $method = $null; $moved = $false; $stagnant = 0; $openGaps = @(); $pageSeqs = @()
  while ($true) {
    $new = Add-GridPageRows $all $page $Ctl
    # (10/28/2026) a row OCR skipped leaves a hole in the row spacing (10/27: 1050484 'BHI' lost) - re-read the page once
    $gaps = @(Get-GridRowGaps $all $page)
    if ($gaps.Count) { Write-Log "OCR page $n has $($gaps.Count) missing row(s) near y=$(($gaps | ForEach-Object { $_.Y }) -join ',') - reading the page again." 'WARN'; Start-Sleep -Milliseconds 400
      $page = Get-GridPage $Ctl; $new += Add-GridPageRows $all $page $Ctl; $gaps = @(Get-GridRowGaps $all $page)
      $left = @(foreach ($g in $gaps) { if (-not (Resolve-GridRowGap $all $page $g $Ctl)) { $g } })
      if ($left.Count) { foreach ($g in $left) { $g | Add-Member -NotePropertyName Page -NotePropertyValue $n -Force; $openGaps += $g }
        Write-Log "Row(s) near y=$(($left | ForEach-Object { $_.Y }) -join ',') on page $n still unreadable - will check the overlap with the other pages." 'WARN'; Save-Shot 'grid_row_gap' $Main | Out-Null } }
    $pageSeqs += , @($page.Rows | Sort-Object RowY | ForEach-Object { $_.Invoice })
    Write-Log "OCR page $n : $($page.Rows.Count) rows, $new new (total $($all.Count))"
    # does the screen have room for more rows? (row pitch from the OCR rows; data area ends ~45 px above the grid bottom)
    $ys = @($page.Rows | ForEach-Object { $_.RowY } | Sort-Object)
    $pitch = if ($ys.Count -ge 2) { ($ys[-1] - $ys[0]) / ($ys.Count - 1) } else { 20 }
    $dataBottom = $Ctl.Grid.T + $Ctl.Grid.H - 45
    $roomLeft = if ($ys.Count) { $dataBottom - $ys[-1] } else { 9999 }
    if ($n -eq 0 -and $roomLeft -gt (2.5 * $pitch)) { Write-Log ("All rows fit on one screen ({0:N0} px free under the last row) - row list is complete." -f $roomLeft); break }
    if ($n -ge 60) { $script:RowsIncomplete = "stopped after 60 grid pages ($($all.Count) rows)"; break }
    $mv = Move-GridDown $Ctl $page $method
    if ($mv) { $method = $mv.Method; $moved = $true; $stagnant = 0; $page = $mv.Page; $n++; continue }
    $stagnant++
    Write-Log "Grid did not move on scroll attempt $stagnant of 2." 'WARN'
    if ($stagnant -lt 2) { Start-Sleep -Milliseconds 600; continue }
    if ($moved) { Write-Log "Bottom of the grid reached (scrolling with '$method' no longer moves it) - row list is complete ($($all.Count) rows)."; break }
    $script:RowsIncomplete = "the grid is full ($($page.Rows.Count) rows on screen) but could not be scrolled, so rows below '$(@($page.Rows)[-1].Invoice)' were not read"
    Save-Shot 'grid_scroll_failed' $Main | Out-Null
    break
  }
  if ($moved) {   # (10/20/2026) the last row can stay half hidden at the bottom edge: Ctrl+End brings it fully into view
    try { Send-Keys '^{END}' 'last grid row into view'; Start-Sleep -Milliseconds 1200
      $pg = Get-GridPage $Ctl; $add = 0
      $add = Add-GridPageRows $all $pg $Ctl
      Write-Log "After Ctrl+End: $($pg.Rows.Count) rows on screen, $add new (total $($all.Count))." } catch { Write-Log "Ctrl+End read failed: $_" 'WARN' } }
  if ($n -gt 0) {   # back to the top (no input needed)
    Send-GridWheel $Ctl (-4 * ($n + 2)); Start-Sleep -Milliseconds 600
    if ($method -eq 'clickpgdn') { try { Send-Keys '^{HOME}' 'back to top of grid' } catch { } } }
  $keys = @($all.Keys)
  foreach ($k in $keys) {
    if (-not $all.Contains($k)) { continue }
    $longer = @($keys | Where-Object { $_ -ne $k -and $all.Contains($_) -and $_.Length -gt $k.Length -and $_.StartsWith($k) })
    if (-not $longer.Count) { continue }
    # (10/27/2026) keep whichever number has the right length for its doc type (10/23: real 114431 was dropped in favour of OCR's 1144311)
    $kLen = Get-ExpectedInvoiceLength $all[$k].DocType
    if ($kLen -and $k.Length -eq $kLen) { foreach ($x in $longer) { $xLen = Get-ExpectedInvoiceLength $all[$x].DocType; if (-not $xLen -or $x.Length -ne $xLen) { Write-Log "Dropping OCR row '$x' - a misread (extra digit) of invoice '$k'." 'WARN'; $all.Remove($x) } } ; continue }
    Write-Log "Dropping OCR row '$k' - it is a cut-off copy of a longer invoice number." 'WARN'; $all.Remove($k)
  }
  # (10/29/2026) a hole is covered when another page shows its two neighbours with enough fully-read rows between them
  $uncovered = @(foreach ($g in $openGaps) {
    $cov = $false
    foreach ($seq in $pageSeqs) { $ia = [array]::IndexOf($seq, $g.Prev); $ib = [array]::IndexOf($seq, $g.Next)
      if ($ia -ge 0 -and $ib -gt $ia -and ($ib - $ia - 1) -ge $g.Missing) { $cov = $true; break } }
    if ($cov) { Write-Log "Gap near y=$($g.Y) on page $($g.Page) (between $($g.Prev) and $($g.Next)) was read on an overlapping page - OK." } else { $g } })
  if ($uncovered.Count) { $script:RowsGap = ($uncovered | ForEach-Object { "row near y=$($_.Y) on page $($_.Page) (between $($_.Prev) and $($_.Next))" }) -join '; ' ; $script:RowsGap = "unread grid row(s): $($script:RowsGap)" }
  if ($script:RowsGap -and -not $script:RowsIncomplete) { $script:RowsIncomplete = $script:RowsGap }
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
  # (10/20/2026) double-clicking the Invoice # cell only puts that cell in edit mode - open the row from the Name cell
  $nc = $lay.Columns['Name']; $openX = if ($nc) { [int]([Math]::Min($nc.Start + 60, ($nc.Start + $nc.End) / 2)) } else { $cx }
  $row | Add-Member -Force NoteProperty ClickX $openX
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
  # (11/2/2026) the Service Repair Order form calls it 'General Info' (and OCR may read its tab row a little lower): accept both
  $pat = if ($Name -eq 'General') { 'General( Info)?' } else { $Name }
  $m = Wait-Until -TimeoutSec 4 -Condition { Find-OcrText (Get-RectOcr $Doc.Hwnd -Top 18 -Height 40) $pat | Select-Object -First 1 }
  if (-not $m -and $Name -eq 'General') { $m = Find-OcrText (Get-RectOcr $Doc.Hwnd -Top 10 -Height 70) $pat | Select-Object -First 1 }
  if (-not $m -and $Name -eq 'General') {   # service form: 'General Info' is the tab just left of 'Service Issues'
    $si = Find-OcrText (Get-RectOcr $Doc.Hwnd -Top 10 -Height 70) 'Service Issues' | Select-Object -First 1
    if ($si) { $m = [pscustomobject]@{ CX = [Math]::Max($si.X - 40, 20); CY = $si.CY } } }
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

  # Period must be "Custom" (otherwise Fetch ignores the From/To dates we type)
  Set-PeriodCustom $ctl
  $ctl = Get-ReportControls $report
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
  # (11/17/2026) prefer a full-grid export (Print preview -> CSV, or Select-All copy) so a grid that will not scroll cannot hide rows
  $rows = $null
  $script:RowSourceUsed = $null
  function Try-FullGridRead([string]$Why) {
    try {
      Write-Log "Reading every grid row via the report Print preview ($Why)."
      $r = Get-RowsViaExport $report
      $script:RowSourceUsed = 'export'
      return , @($r)
    } catch {
      Write-Log "Grid export failed: $($_.Exception.Message)" 'WARN'; Save-Shot 'grid_export_failed' | Out-Null
      Reset-RimssState; [void](Set-Foreground $Main)
    }
    try {
      Write-Log "Reading every grid row via Select All + copy ($Why)."
      $r = Get-RowsViaClipboard $ctl
      $script:RowSourceUsed = 'clipboard'
      return , @($r)
    } catch {
      Write-Log "Grid clipboard copy failed: $($_.Exception.Message)" 'WARN'; Save-Shot 'grid_clipboard_failed' | Out-Null
    }
    return $null
  }
  if ($RowSource -in 'Auto', 'Export') {
    $rows = Try-FullGridRead "RowSource=$RowSource"
    if ($null -eq $rows -and $RowSource -eq 'Export') { throw 'Grid export (and clipboard copy) failed.' }
  }
  if ($null -eq $rows) { $rows = Get-RowsViaOcr $ctl; if (-not $script:RowSourceUsed) { $script:RowSourceUsed = 'ocr' } }
  # if OCR scrolling could not reach the bottom, try a full-grid method once more and prefer it when it is at least as complete
  if ($script:RowsIncomplete -and $script:RowSourceUsed -eq 'ocr') {
    $fallback = Try-FullGridRead 'OCR scroll did not reach the bottom'
    if ($script:RowSourceUsed -eq 'export' -and $fallback -and @($fallback).Count -ge @($rows).Count) {
      $vis = @($rows | ForEach-Object { $_.Invoice })
      $miss = @($vis | Where-Object { @($fallback | ForEach-Object { $_.Invoice }) -notcontains $_ })
      if (-not $miss.Count) {
        Write-Log "Full-grid export returned $(@($fallback).Count) row(s) and includes every on-screen invoice - using that list instead of the incomplete OCR read."
        $rows = $fallback
        $script:RowsIncomplete = $null
      } else { Write-Log "Full-grid export missed on-screen invoice(s) $($miss -join ', ') - keeping the OCR list and the incomplete flag." 'WARN' }
    } elseif ($fallback) { Write-Log "OCR scroll was incomplete and the fallback source '$($script:RowSourceUsed)' is not a Print-preview export - keeping the incomplete flag." 'WARN' }
  }
  $rows = @($rows)
  $script:GridReadCount = $rows.Count
  $rowsFile = Join-Path $WorkDir ("rows_{0}.csv" -f $Target.ToString('yyyy-MM-dd'))
  $rows | Export-Csv -LiteralPath $rowsFile -NoTypeInformation -Encoding UTF8
  # (10/30/2026) also keep a copy next to the manifest, and never report RowsComplete without a readable rows file
  $rowsOk = $false; $dayRows = ''
  try { $rowsOk = (Test-Path -LiteralPath $rowsFile) -and (@(Import-Csv -LiteralPath $rowsFile).Count -eq $rows.Count)
    $dayRows = Join-Path $script:DayDir (Split-Path $rowsFile -Leaf); New-Item -ItemType Directory -Force -Path $script:DayDir | Out-Null; Copy-Item -LiteralPath $rowsFile -Destination $dayRows -Force } catch { Write-Log "Rows file check/copy failed: $_" 'WARN' }
  if (-not $rowsOk) { $script:RowsIncomplete = "rows file $rowsFile was not written or is unreadable" }
  Write-Log "Rows read: $($rows.Count) via $($script:RowSourceUsed) (saved to $rowsFile; copy $dayRows)"
  $Status.RowsRead = $rows.Count; $Status.RowsFile = $rowsFile; $Status.RowsComplete = ($rowsOk -and -not $script:RowsIncomplete); if ($script:RowsIncomplete) { $Status.RowsIncomplete = $script:RowsIncomplete }
  try {
    $gl = Get-GridOcr $ctl.Grid; $lay = Get-GridLayout $ctl.Grid $gl
    $seenRows = @(Read-GridRowsByOcr $ctl.Grid $gl $lay); $seen = @($seenRows | ForEach-Object { $_.Invoice })
    $known = @($rows | ForEach-Object { $_.Invoice })
    $missing = @($seen | Where-Object { $known -notcontains $_ })
    if ($missing.Count) {   # (10/28/2026) add a missed row when the cross-check read it fully; only unreadable ones keep the day Partial
      $rescued = @($seenRows | Where-Object { $missing -contains $_.Invoice -and (Test-UsableGridRow $_ $ctl) })
      foreach ($x in $rescued) { Write-Log "Cross-check: adding row $($x.Invoice) ($($x.Location), $($x.DocType), '$($x.Name)') that the page reads missed." 'WARN'; $rows += $x }
      if ($rescued.Count) { $rows | Export-Csv -LiteralPath $rowsFile -NoTypeInformation -Encoding UTF8; $Status.RowsRead = $rows.Count }
      $missing = @($missing | Where-Object { @($rescued | ForEach-Object { $_.Invoice }) -notcontains $_ })
    }
    if ($missing.Count) {   # (10/20/2026) row list not trustworthy: end Partial (day stays pending) instead of a false 'Success, 0'
      Write-Log "Cross-check: OCR sees invoices that are not in the row list: $($missing -join ', ')" 'WARN'
      if (-not $script:RowsIncomplete) { $script:RowsIncomplete = "after reading, the grid shows $($missing.Count) invoice(s) that are not in the row list ($((@($missing) | Select-Object -First 5) -join ', ') ...)" }
      Write-Log "ROW LIST MAY BE INCOMPLETE: $($script:RowsIncomplete)" 'ERROR'
      $Status.RowsComplete = $false; $Status.RowsIncomplete = $script:RowsIncomplete
    } else { Write-Log "Cross-check OK ($($seen.Count) visible invoice numbers all in the list)." }
    # (11/18/2026) never treat a short export/copy, or a full visible page without a real Print-preview CSV, as complete
    # (cross-check may have filled in on-screen rows, but that does not prove rows below were read)
    $visN = @($seen).Count
    $sourceCount = [int]$script:GridReadCount
    $ys = @($seenRows | ForEach-Object { $_.RowY } | Sort-Object)
    $pitch = if ($ys.Count -ge 2) { ($ys[-1] - $ys[0]) / ($ys.Count - 1) } else { 20 }
    $roomLeft = if ($ys.Count) { ($ctl.Grid.T + $ctl.Grid.H - 45) - $ys[-1] } else { 9999 }
    $pageFull = ($visN -ge 28) -or ($ys.Count -and $roomLeft -le (2.5 * $pitch))
    if ($sourceCount -lt $visN) {
      $script:RowsIncomplete = "grid $($script:RowSourceUsed) returned $sourceCount row(s) but $visN are visible on screen - not a complete list"
    } elseif ($script:RowSourceUsed -ne 'export' -and $pageFull) {
      $script:RowsIncomplete = "the grid is full ($visN rows on screen) and no full Print-preview export succeeded, so rows below may be missing"
    }
    if ($script:RowsIncomplete) {
      Write-Log "ROW LIST MAY BE INCOMPLETE: $($script:RowsIncomplete)" 'ERROR'
      $Status.RowsComplete = $false; $Status.RowsIncomplete = $script:RowsIncomplete
    } else { $Status.RowsComplete = [bool]$rowsOk }
  } catch { Write-Log "Cross-check skipped: $_" 'WARN' }

  # ---- choose invoices (Kelly's rules)
  $cands = @(); $ignored = 0
  $dateRx = '^' + [regex]::Escape($TargetText) + '(\s|$)'
  foreach ($r in $rows) {
    $amt = ConvertFrom-Money $r.AmountAccount
    if ($r.Location -notmatch "^$($Cfg.Store)") { $ignored++; continue }
    if ($r.Date -and $r.Date -notmatch $dateRx) {   # (10/20/2026) a narrow Date column shows '10/12/2..' - accept it when it matches the start of the target date
      $dOk = $false
      if ($r.Date -match '^\s*(\d{1,2}/\d{1,2}(/\d{0,4})?)\s*(\.+|\u2026)?\s*$') { $dOk = $TargetText.StartsWith($matches[1]) }   # (10/23/2026) also accept a single trailing dot ('10/22/2.') - the fetch is a one-day range anyway
      if (-not $dOk) { $ignored++; continue }
    }
    if ($Cfg.RequirePositiveAccount -and -not ($amt -ge [double]$Cfg.MinAmountAccount)) { $ignored++; continue }
    $cands += $r
  }
  Write-Log ("{0} {1} on-account rows for {2} ({3} other rows ignored: other stores, paid at the counter, zero/negative)." -f $cands.Count, $Cfg.Store, $TargetText, $ignored)
  $Status.Candidates = $cands.Count
  if ($cands.Count -eq 0) {   # (10/23/2026) safety net: never report 'Success, 0' if the row list holds store rows with Amount Account >= min
    $elig = @($rows | Where-Object { $_.Location -match "^$($Cfg.Store)" -and ((ConvertFrom-Money $_.AmountAccount) -ge [double]$Cfg.MinAmountAccount) })
    if ($elig.Count) {
      $script:RowsIncomplete = "0 candidates chosen but the row list has $($elig.Count) $($Cfg.Store) row(s) with Amount Account >= $($Cfg.MinAmountAccount) ($((@($elig) | ForEach-Object { $_.Invoice }) -join ', ')) - filter bug, check"
      Write-Log $script:RowsIncomplete 'ERROR'; $Status.RowsComplete = $false; $Status.RowsIncomplete = $script:RowsIncomplete
    }
  }
  $todo = @()
  foreach ($r in $cands) {
    $base = @{ InvoiceDate = $Target.ToString('yyyy-MM-dd'); InvoiceNumber = $r.Invoice; DocNumber = $r.DocNumber; Customer = $r.Name; CustomerType = $r.CustomerType
      AmountAccount = $r.AmountAccount; Email = $r.Email; EmailSource = $(if ($r.Email) { 'grid' } else { '' }) }
    if ($r.DocType -notmatch $Cfg.DocTypePattern) { $base.Skipped = "Y - doc type '$($r.DocType)' (not an Invoice; check with Kelly)"; Set-ManifestRow $base; $Status.Skipped++; continue }
    $myAmt = ConvertFrom-Money $r.AmountAccount; $pfx = ($r.Name -replace '[^A-Za-z0-9]', '')
    $pfx = $pfx.Substring(0, [Math]::Min(6, $pfx.Length))
    $offset = $rows | Where-Object { $_.Location -match "^$($Cfg.Store)" -and ((ConvertFrom-Money $_.AmountAccount) + $myAmt) -eq 0 -and $pfx -and (($_.Name -replace '[^A-Za-z0-9]', '') -like "$pfx*") } | Select-Object -First 1
    if ($offset) { $base.Skipped = "Y - reversed by credit $($offset.Invoice) ($($offset.AmountAccount)) the same day; check with Kelly"; Set-ManifestRow $base; $Status.Skipped++; continue }
    # (10/29/2026) an invoice the manifest already records as emailed is left completely untouched (keeps Penny's EmailSent/SentAt/PdfPath/Notes)
    $sentRow = $Manifest | Where-Object { $_.InvoiceNumber -eq $r.Invoice -and $_.EmailSent -match '^(Y|YES|TRUE)$' } | Select-Object -First 1
    if ($sentRow) { Write-Log "Invoice $($r.Invoice) already emailed ($($sentRow.SentAt)) per the manifest - leaving it alone."; $Status.Skipped++; continue }
    if (@($Cfg.AlreadySentInvoices) -contains [string]$r.Invoice -and ($Manifest | Where-Object { $_.InvoiceNumber -eq $r.Invoice })) { Write-Log "Invoice $($r.Invoice) is in AlreadySentInvoices and already in the manifest - leaving its row alone."; $Status.Skipped++; continue }
    if (@($Cfg.AlreadySentInvoices) -contains [string]$r.Invoice) { $base.Skipped = "Y - already emailed (AlreadySentInvoices)"; Set-ManifestRow $base; $Status.Skipped++; continue }
    if ($r.CustomerType -match $Cfg.SkipCustomerTypePattern) { $base.Skipped = "Y - government customer ($($r.CustomerType))"; Set-ManifestRow $base; $Status.Skipped++; continue }
    if ($Cfg.SkipCustomerNamePattern -and $r.Name -match $Cfg.SkipCustomerNamePattern) { $base.Skipped = "Y - government name ($($r.Name))"; Set-ManifestRow $base; $Status.Skipped++; continue }
    $govNameHit = Get-GovernmentNameHit $r.Name
    if ($govNameHit) { $base.Skipped = "Y - Government (name contains '$govNameHit')"; Write-Log "Skipping $($r.Invoice) - Government (name contains '$govNameHit')."; Set-ManifestRow $base; $Status.Skipped++; continue }
    if ($Cfg.ReviewCustomerTypePattern -and $r.CustomerType -match $Cfg.ReviewCustomerTypePattern) { $base.Skipped = "Y - customer type '$($r.CustomerType)' (state contract? confirm with Kelly)"; Set-ManifestRow $base; $Status.Skipped++; continue }
    # (11/3/2026) ManualOnlyInvoices (config) + manual_only_auto.txt (service invoices whose print failed once): never opened, Kelly sends by hand
    if ((Get-ManualOnlyInvoices) -contains [string]$r.Invoice) {
      $base.Skipped = 'NEEDS_MANUAL - service invoice - send by hand'; $base.Notes = 'service invoice - send by hand'
      Write-Log "Invoice $($r.Invoice) is manual-only (ManualOnlyInvoices) - not opening it; marked NEEDS_MANUAL." 'WARN'; Set-ManifestRow $base; $Status.Skipped++; continue }
    $done = $Manifest | Where-Object { $_.InvoiceNumber -eq $r.Invoice -and $_.PdfPath -and $_.Skipped -eq 'N' -and (Test-Path -LiteralPath $_.PdfPath) } | Select-Object -First 1
    if ($done -and -not $DryRun) { Write-Log "Invoice $($r.Invoice) already exported earlier ($($done.PdfPath)) - skipping."; $Status.Exported++; continue }
    $todo += [pscustomobject]@{ Row = $r; Base = $base }
  }
  if ($MaxInvoices -gt 0 -and $todo.Count -gt $MaxInvoices) { Write-Log "Limiting to the first $MaxInvoices of $($todo.Count) invoices (-MaxInvoices)."; $todo = @($todo[0..($MaxInvoices - 1)]); $Limited = $true }
  Write-Log "Invoices to process now: $($todo.Count)"

  # ---- each invoice
  foreach ($t in $todo) {
    $r = $t.Row; $row = $t.Base.Clone(); $inv = $r.Invoice; $script:PrintStage = $false
    Write-Log "---- Invoice $inv ($($r.Name))"
    try {
      Assert-NoUserActivity "start invoice $inv"
      [void](Set-Foreground $Main); $report = Open-CustomerSalesReport
      $gridRow = Show-OnlyInvoice $ctl $inv
      $beforeDocs = @(Get-MdiChildren $Main | ForEach-Object { [int64]$_.Hwnd })
      Start-Sleep -Milliseconds 900   # (10/20/2026) let the filtered grid settle before double-clicking
      Invoke-Click -X $gridRow.ClickX -Y $gridRow.RowY -Double -Why "open invoice $inv"
      $doc = Wait-Until -TimeoutSec 15 -Condition { Get-MdiChildren $Main | Where-Object { $_.Title -match '^(POS|Service) Document' -and $beforeDocs -notcontains [int64]$_.Hwnd } | Select-Object -First 1 }
      if (-not $doc) {   # one retry: re-narrow and double-click again
        Write-Log "Invoice tab for $inv did not open - narrowing again and retrying the double-click." 'WARN'
        [void](Set-Foreground $Main); $gridRow = Show-OnlyInvoice $ctl $inv; Start-Sleep -Milliseconds 900
        Invoke-Click -X $gridRow.ClickX -Y $gridRow.RowY -Double -Why "open invoice $inv (retry)"
        $doc = Wait-Until -TimeoutSec 30 -Condition { Get-MdiChildren $Main | Where-Object { $_.Title -match '^(POS|Service) Document' -and $beforeDocs -notcontains [int64]$_.Hwnd } | Select-Object -First 1 }
      }
      if (-not $doc) { Save-Shot "doc_not_opened_$inv" | Out-Null; throw "Invoice tab did not open for $inv." }
      [void]$script:OpenedDocs.Add([int64]$doc.Hwnd)
      Write-Log "Opened '$($doc.Title)'"
      if ($doc.Title -match '(\d{5,})') { $row.DocNumber = $Matches[1] }
      Start-Sleep -Seconds 1
      $docTop = [RimssNative]::RectOf($doc.Hwnd).T

      # make sure it is the right invoice
      $dl = Get-RectOcr $doc.Hwnd -Top 0 -Height 230
      $invField = Get-FieldByLabel $doc.Hwnd $dl 'Invoice ?[#s$S5]?:'
      if (-not $invField -or (ConvertTo-OcrDigits $invField.Text) -ne $inv) { Start-Sleep -Milliseconds 1500; $dl = Get-RectOcr $doc.Hwnd -Top 0 -Height 230; $f2 = Get-FieldByLabel $doc.Hwnd $dl 'Invoice ?[#s$S5]?:'; if ($f2) { $invField = $f2 } }
      $invDigits = if ($invField) { ConvertTo-OcrDigits $invField.Text } else { '' }
      if ($invDigits -ne $inv) {
        $ctlHit = Get-ChildControls $doc.Hwnd | Where-Object { $_.Text -and (ConvertTo-OcrDigits ($_.Text -replace '^SLC-','')) -eq $inv } | Select-Object -First 1
        $ocrHit = $dl | Where-Object { $_.Text -match ('Invoice\D{0,4}' + $inv + '(?!\d)') -or (ConvertTo-OcrDigits $_.Text.Trim()) -eq $inv } | Select-Object -First 1
        if ($ctlHit) { $invDigits = $inv; $invField = [pscustomobject]@{ Text = $ctlHit.Text; Source = 'control-scan' } }
        elseif ($ocrHit) { $invDigits = $inv; $invField = [pscustomobject]@{ Text = $ocrHit.Text; Source = 'ocr-line' } }
        else { Write-Log ("DIAG label=" + [bool]$invField + " lines: " + (($dl | ForEach-Object { $_.Text }) -join ' | ')) 'WARN'; Write-Log ("DIAG controls: " + ((Get-ChildControls $doc.Hwnd | Where-Object { $_.T -lt ($docTop + 230) } | ForEach-Object { "[$($_.Class -replace 'WindowsForms10\.','')@$($_.L),$($_.T) '$($_.Text)']" }) -join ' ')) 'WARN' }
      }
      if ($invDigits -ne $inv -and $r.DocType -match '^\s*Serv') {
        # (10/29/2026) Service Invoices open as a 'Service Repair Order - <doc#>' tab (title is 'Service Document - 0' until it loads).
        # The number is in the grey read-only 'Inv. #' box right of 'Doc. #' on the General tab, which full-width OCR misses; it reads when cropped small.
        [void](Wait-Until -TimeoutSec 10 -Condition { $tt = [RimssNative]::TextOf($doc.Hwnd); $tt -and $tt -notmatch '-\s*0\s*$' })
        $tt = [RimssNative]::TextOf($doc.Hwnd); Write-Log "Service tab title now '$tt'"; if ($tt -match '(\d{4,})\s*$') { $row.DocNumber = $Matches[1] }
        $hit = Find-ServiceInvNumber $doc.Hwnd $inv -Diag
        if ($hit) { $invDigits = $inv; $invField = [pscustomobject]@{ Text = $hit; Source = 'service Inv. # strip OCR' } }
      }
      if ($invDigits -ne $inv -and $r.DocType -match '^\s*Serv') {
        # (10/30/2026) no retry loop: mark for Kelly, one screenshot, close the tab, move on
        Save-Shot "needs_manual_$inv" $Main | Out-Null
        $row.Skipped = "NEEDS_MANUAL - service invoice opened as '$([RimssNative]::TextOf($doc.Hwnd))' but its Inv. # box could not be read; export by hand"
        Write-Log "Invoice $inv NEEDS_MANUAL: $($row.Skipped)" 'WARN'; $Status.Skipped++
        [void](Set-Foreground $Main); $before = Get-RimssTop; Close-WindowGracefully $doc.Hwnd
        if (-not (Wait-WindowGone $doc.Hwnd 4)) { [void](Resolve-SavePrompt $before); [void](Wait-WindowGone $doc.Hwnd 8) }
        $script:OpenedDocs.Remove([int64]$doc.Hwnd); Set-ManifestRow $row; $ConsecutiveFailures = 0; continue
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
      # (11/5/2026) AP destination order: OverrideApEmails (beats Customer Master) → Customer Master → KnownApEmails → none
      $overridden = $false
      if ($Cfg.OverrideApEmails) {
        foreach ($kp in $Cfg.OverrideApEmails.PSObject.Properties) {
          if ($kp.Name -notlike '_*' -and $row.Customer -match $kp.Name) {
            $row.Email = $kp.Value; $row.EmailSource = "override AP list (config OverrideApEmails: $($kp.Name))"; $overridden = $true; break } } }
      if (-not $overridden) {
        if ($posEmail -and $posEmail.Text -match '@') { $row.Email = $posEmail.Text; $row.EmailSource = 'Customer Master (POS Invoice Email)' }
        elseif ($email -match '@') { $row.Email = $email; $row.EmailSource = 'Customer Master (Business Email)' }
        if (-not $row.Email -and $Cfg.KnownApEmails) {
          foreach ($kp in $Cfg.KnownApEmails.PSObject.Properties) { if ($kp.Name -notlike '_*' -and $row.Customer -match $kp.Name) { $row.Email = $kp.Value; $row.EmailSource = "known AP list (config KnownApEmails: $($kp.Name))"; break } } } }
      $govSkip = [bool]($Cfg.SkipCustomerNamePattern -and $row.Customer -match $Cfg.SkipCustomerNamePattern)
      $govReason = $null
      $govNameHit = Get-GovernmentNameHit $row.Customer
      if ($govNameHit) { $govReason = "name contains '$govNameHit'" }
      elseif (Test-GovernmentEmailDomain $row.Email) { $govReason = "email domain $(Get-EmailDomain $row.Email)" }
      if ($govReason) { $govSkip = $true }
      Write-Log "Customer Master: code='$($row.CustomerCode)' email='$($row.Email)' source='$($row.EmailSource)' name='$($row.Customer)'"
      Open-SubTab $doc 'General'
      # (10/20/2026) also accept the invoice number on its own OCR line or in a control (OCR often splits 'Invoice #:' from the value)
      $chkOk = [bool](Wait-Until -TimeoutSec 8 -Condition { (Get-RectOcr $doc.Hwnd -Top 0 -Height 230 | Where-Object { (ConvertTo-OcrDigits $_.Text) -match ('Invoice\D{0,4}' + $inv + '(?!\d)') -or $_.Text -match ('Invoice\D{0,4}' + $inv + '(?!\d)') -or (ConvertTo-OcrDigits $_.Text.Trim()) -eq $inv } | Select-Object -First 1) -or (Get-ChildControls $doc.Hwnd | Where-Object { $_.Text -and (ConvertTo-OcrDigits ($_.Text -replace '^SLC-','')) -eq $inv } | Select-Object -First 1) })
      if (-not $chkOk -and $r.DocType -match '^\s*Serv') { $chkOk = [bool](Wait-Until -TimeoutSec 8 -Condition { Find-ServiceInvNumber $doc.Hwnd $inv }) }
      if (-not $chkOk) { throw 'Could not get back to the General sub-tab.' }

      if ($govSkip) {
        if ($govReason) { $row.Skipped = "Y - Government ($govReason)"; $Status.Skipped++; Write-Log "Skipping $inv - Government ($govReason)." }
        else { $row.Skipped = "Y - government name ($($row.Customer))"; $Status.Skipped++; Write-Log "Skipping $inv - government name '$($row.Customer)'." }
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
        $script:PrintStage = $true
        Click-OcrTarget $print 'invoice Print menu'
        $menuPat = if ($r.DocType -match '^\s*Serv') { 'Document|(Service )?Invoice|Repair Order|Customer (Copy|Invoice)' } else { 'Document' }
        $docItem = Find-MenuItem $before $menuPat $print.CX ($print.CY + 8)
        if ($docItem) { Write-Log "Print menu item chosen: '$($docItem.Text)'" }
        if (-not $docItem) { Save-Shot "print_menu_$inv" | Out-Null
          try { Write-Log ("DIAG Print menu OCR: " + ((Get-OcrOfRect -X ([Math]::Max(0, $print.CX - 60)) -Y ($print.CY + 8) -W 420 -H 420 -Scale 2.5 | ForEach-Object { $_.Text }) -join ' | ')) 'WARN' } catch { }
          Send-Keys '{ESC}' 'close Print menu'; throw "'Document' not found under Print." }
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
          # (11/2/2026) service forms may say 'Repair Order'/'Inv. #' rather than 'Invoice': accept the exact number on such a line
          if ($verified -ne 'Y' -and $r.DocType -match '^\s*Serv') { $svcLines = ($pt.Text -split "`n" | Where-Object { $_ -match '(?i)Inv|Repair|Order|Service|#' }) -join ' '; if ((ConvertTo-OcrDigits $svcLines) -match "(^|\D)$inv(\D|$)") { $verified = 'Y' } }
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
      Write-Log "Invoice $inv FAILED: $($_.Exception.Message)" 'ERROR'
      Save-Shot "error_$inv" | Out-Null
      if ($script:PrintStage -and ($r.DocType -match '^\s*Serv' -or $inv.Length -eq 6)) {
        # (11/3/2026) a service invoice whose print path failed: hand it to Kelly and never retry it (remove it from manual_only_auto.txt to retry)
        $row.Skipped = "NEEDS_MANUAL - service invoice - send by hand (print failed: $($_.Exception.Message))"; $row.Notes = 'service invoice - send by hand'
        Add-ManualOnlyInvoice $inv "service print failed: $($_.Exception.Message)"
        Write-Log "Invoice $inv marked NEEDS_MANUAL and added to $ManualAutoPath (will not be retried)." 'WARN'
        $Status.Skipped++; Set-ManifestRow $row
      } else {
        $ConsecutiveFailures++; $Status.Errors++
        $row.Skipped = "ERROR - $($_.Exception.Message)"; Set-ManifestRow $row }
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