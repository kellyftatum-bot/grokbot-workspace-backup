<#
.SYNOPSIS
  Daily wrapper (Kelly, 10/19/2026). Every weekday at 11:35 AM (Kelly's lunch) the "Odin RIMSS Invoices" task runs this.
  It exports the PREVIOUS BUSINESS DAY's Sandy invoices (Monday exports Friday; after a store holiday the next business
  day covers the last business day before it). Invoices then go out automatically (Penny's email step) - no daily approval.

  One-time catch-up: catchup_pending.json lists extra invoice days (10/12-10/16/2026) that the first run on or after its
  RunOn date (Tue 10/20/2026) exports first, oldest first, before the normal day (Mon 10/19). Days that finish are removed
  from the list; when nothing is left the file is renamed catchup_done_<date>.json and the wrapper is in plain daily mode.
  If a day can't be finished (PC locked, mouse touched, RIMSS error, "Skip today"), it is kept in / added to that list so
  the next weekday run picks it up again.

  Output per invoice day, unchanged: Invoices\YYYY-MM-DD\ (PDFs, manifest.csv, _run_status.json).
  Status of each wrapper run: _automation\status\last_daily.json (latest) and _automation\status\daily_<run date>.json.

  .\Daily-RimssInvoices.ps1                     # what the scheduled task runs
  .\Daily-RimssInvoices.ps1 -Plan               # dry run: shows which days/commands it would run; no RIMSS, writes nothing
  .\Daily-RimssInvoices.ps1 -Plan -Today 2026-10-20
#>
param([switch]$Plan, [Nullable[datetime]]$Today = $null, [switch]$NoCatchUp)
$ErrorActionPreference = 'Continue'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$culture = [System.Globalization.CultureInfo]::InvariantCulture
. (Join-Path $here 'RimssLib.ps1')

$root = Split-Path -Parent $here
$holidays = @('NewYearsDay', 'MemorialDay', 'IndependenceDay', 'LaborDay', 'Thanksgiving', 'ChristmasDay')
$cfgPath = Join-Path $here 'config.json'
if (Test-Path $cfgPath) { $j = Get-Content $cfgPath -Raw | ConvertFrom-Json; if ($j.Holidays) { $holidays = @($j.Holidays) }; if ($j.OutputRoot) { $root = [string]$j.OutputRoot } }

$runDay = if ($Today) { ([datetime]$Today).Date } else { (Get-Date).Date }
$statusDir = Join-Path $here 'status'
$cuPath = Join-Path $here 'catchup_pending.json'
$st = [ordered]@{ RunAt = (Get-Date).ToString('s'); RunDate = $runDay.ToString('yyyy-MM-dd'); Mode = 'Daily'; Result = 'Running'; Message = ''
  DailyInvoiceDate = $null; Days = @(); CatchUpRemaining = @(); CatchUpFile = $null; StatusFile = (Join-Path $statusDir ("daily_{0}.json" -f $runDay.ToString('yyyy-MM-dd'))) }
function Out-Plan([string]$s) { if ($Plan) { Write-Host $s } }
function Save-DailyStatus {
  if ($Plan) { Write-Host ("PLAN status (not written): " + ($st | ConvertTo-Json -Depth 5 -Compress)); return }
  New-Item -ItemType Directory -Force $statusDir | Out-Null
  $json = $st | ConvertTo-Json -Depth 5
  Set-Content -LiteralPath (Join-Path $statusDir 'last_daily.json') -Value $json -Encoding UTF8
  Set-Content -LiteralPath $st.StatusFile -Value $json -Encoding UTF8
}
function Get-DayStatus([datetime]$d) {
  $p = Join-Path (Join-Path $root $d.ToString('yyyy-MM-dd')) '_run_status.json'
  if (-not (Test-Path $p)) { return $null }
  try { return (Get-Content $p -Raw | ConvertFrom-Json) } catch { return $null }
}

if (-not $Plan) {
  $mutex = New-Object System.Threading.Mutex($false, 'Local\OdinRimssDaily')
  if (-not $mutex.WaitOne(0)) { exit 3 }   # another daily run is still going
}

if (-not (Test-BusinessDay $runDay $holidays)) {
  $st.Result = 'NotBusinessDay'; $st.Message = "$($runDay.ToString('ddd yyyy-MM-dd')) is not a business day - nothing to do."
  Out-Plan $st.Message; Save-DailyStatus; exit 0
}
$daily = Get-PreviousBusinessDay $runDay $holidays
$st.DailyInvoiceDate = $daily.ToString('yyyy-MM-dd')

# ---- which days: pending catch-up days (oldest first), then the previous business day
$days = New-Object System.Collections.ArrayList
$cu = $null
if (-not $NoCatchUp -and (Test-Path $cuPath)) {
  try { $cu = Get-Content $cuPath -Raw | ConvertFrom-Json } catch { $st.Message = "catchup_pending.json unreadable: $_"; $cu = $null }
  if ($cu) {
    $runOn = [datetime]::ParseExact([string]$cu.RunOn, 'yyyy-MM-dd', $culture)
    if ($runDay -ge $runOn) {
      $st.Mode = 'CatchUp+Daily'; $st.CatchUpFile = $cuPath
      foreach ($s in @($cu.Dates)) { $d = [datetime]::ParseExact([string]$s, 'yyyy-MM-dd', $culture); if ($d -lt $runDay -and -not ($days -contains $d)) { [void]$days.Add($d) } }
    } else { Out-Plan "Catch-up waits until $($cu.RunOn) (today is $($runDay.ToString('yyyy-MM-dd')))." }
  }
}
if (-not ($days -contains $daily)) { [void]$days.Add($daily) }
$days = @($days | Sort-Object)
Out-Plan ("Run date {0} ({1}), mode {2}. Invoice days: {3}" -f $runDay.ToString('yyyy-MM-dd'), $runDay.DayOfWeek, $st.Mode, (($days | ForEach-Object { $_.ToString('ddd yyyy-MM-dd') }) -join ', '))

# ---- run each day with the existing robot (same outputs as always)
$results = New-Object System.Collections.ArrayList
$first = $true; $stopped = $null
foreach ($d in $days) {
  $ds = $d.ToString('yyyy-MM-dd')
  $dayDir = Join-Path $root $ds
  $row = [ordered]@{ Date = $ds; Kind = $(if ($d -eq $daily) { 'Daily' } else { 'CatchUp' }); ExitCode = $null; Result = $null; Exported = $null; Skipped = $null; Errors = $null; Candidates = $null; Message = $null
    StatusFile = (Join-Path $dayDir '_run_status.json'); Manifest = (Join-Path $dayDir 'manifest.csv') }
  if ($stopped) { $row.Result = 'NotRun'; $row.Message = "Not started: $stopped"; [void]$results.Add([pscustomobject]$row); continue }
  $prev = Get-DayStatus $d
  if ($prev -and $prev.Result -eq 'Success' -and -not $prev.DryRun) {
    $row.Result = 'AlreadyDone'; $row.Exported = $prev.Exported; $row.Message = "Already completed at $($prev.RunEnd)"
    Out-Plan "  $ds : already done ($($prev.RunEnd)) - skipped"; [void]$results.Add([pscustomobject]$row); continue
  }
  $args2 = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', "`"$here\Export-RimssInvoices.ps1`"", '-InvoiceDate', $ds)
  if (-not $first) { $args2 += '-NoCountdown' }
  if ($Plan) { Out-Plan ("  $ds : would run  powershell.exe " + ($args2 -join ' ') + $(if ($prev) { "   (last result: $($prev.Result))" } else { '' })); $row.Result = 'Planned'; [void]$results.Add([pscustomobject]$row); $first = $false; continue }
  $p = Start-Process powershell.exe -ArgumentList $args2 -WindowStyle Hidden -Wait -PassThru
  $first = $false
  $row.ExitCode = $p.ExitCode
  $now = Get-DayStatus $d
  if ($now -and $now.RunStart -and ([datetime]$now.RunStart) -ge ([datetime]$st.RunAt).AddMinutes(-1)) {
    $row.Result = $now.Result; $row.Exported = $now.Exported; $row.Skipped = $now.Skipped; $row.Errors = $now.Errors; $row.Candidates = $now.Candidates; $row.Message = $now.Message
  } else { $row.Result = "Exit$($p.ExitCode)"; $row.Message = 'The robot exited before writing a status for this day (see status\last_run.json and the newest log in logs\).' }
  [void]$results.Add([pscustomobject]$row)
  if ($p.ExitCode -in 4, 10, 11, 12, 13) { $stopped = "the run for $ds stopped with exit code $($p.ExitCode) (4 mouse/keyboard used, 10 PC locked, 11 RIMSS closed, 12 not logged in, 13 RIMSS dialog open)" }
  elseif ($row.Result -eq 'SkippedByUser') { $stopped = "Kelly pressed 'Skip today' on the countdown" }
}
$st.Days = @($results)

# ---- unfinished days stay pending for the next weekday run; the one-time list retires itself when empty
$unfinished = @($results | Where-Object { $_.Result -notin 'Success', 'AlreadyDone', 'Planned' } | ForEach-Object { $_.Date })
if ($Plan) { $unfinished = @() }
$st.CatchUpRemaining = $unfinished
if (-not $Plan) {
  if ($unfinished.Count) {
    $runOnKeep = if ($cu -and $cu.RunOn) { [string]$cu.RunOn } else { $runDay.ToString('yyyy-MM-dd') }
    $obj = [ordered]@{ RunOn = $runOnKeep; Dates = $unfinished; Reason = 'Days not finished yet - the next weekday run tries them again.'; UpdatedAt = (Get-Date).ToString('s')
      Created = $(if ($cu -and $cu.Created) { $cu.Created } else { (Get-Date).ToString('s') }); Note = $(if ($cu) { $cu.Note } else { '' }) }
    $obj | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath $cuPath -Encoding UTF8
    $st.CatchUpFile = $cuPath
  } elseif (Test-Path $cuPath) {
    $done = Join-Path $here ("catchup_done_{0}.json" -f $runDay.ToString('yyyy-MM-dd'))
    Move-Item -LiteralPath $cuPath -Destination $done -Force
    $st.CatchUpFile = $done
  }
}
$ok = @($results | Where-Object { $_.Result -in 'Success', 'AlreadyDone', 'Planned' }).Count
$st.Result = if ($Plan) { 'Plan' } elseif ($ok -eq $results.Count) { 'Success' } elseif ($ok -gt 0) { 'Partial' } else { 'Failed' }
$exported = ($results | Where-Object { $_.Exported } | Measure-Object -Property Exported -Sum).Sum
$st.Message = if ($Plan) { "Plan only: would run $(@($results | Where-Object { $_.Result -eq 'Planned' }).Count) of $($results.Count) day(s); nothing was started or written." } else { "" }; if (-not $Plan) { $st.Message = ("{0} of {1} invoice day(s) done; {2} PDF(s) exported this run." -f $ok, $results.Count, [int]$exported) + $(if ($stopped) { " Stopped early: $stopped." } else { '' }) + $(if ($unfinished.Count) { " Still pending for the next run: $($unfinished -join ', ')." } else { '' }) }
Save-DailyStatus
if ($Plan) { Write-Host $st.Message }
