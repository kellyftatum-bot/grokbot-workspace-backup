# Weekly wrapper (Kelly, 10/9/2026): every Monday at lunch, export the previous week's (Mon-Fri) Sandy invoices.
param([Nullable[datetime]]$WeekOf = $null)
$ErrorActionPreference = 'Continue'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$today = (Get-Date).Date
if ($WeekOf) { $mon = $WeekOf.Value.Date } else { $mon = $today.AddDays(-7 - (([int]$today.DayOfWeek + 6) % 7)) }
$days = 0..4 | % { $mon.AddDays($_) }
$results = @()
$first = $true
foreach ($d in $days) {
  $args2 = @('-NoProfile','-ExecutionPolicy','Bypass','-File',"`"$here\Export-RimssInvoices.ps1`"",'-InvoiceDate',$d.ToString('yyyy-MM-dd'))
  if (-not $first) { $args2 += '-NoCountdown' }
  $p = Start-Process powershell.exe -ArgumentList $args2 -WindowStyle Hidden -Wait -PassThru
  $results += [pscustomobject]@{ Date = $d.ToString('yyyy-MM-dd'); ExitCode = $p.ExitCode }
  $first = $false
  if ($p.ExitCode -in 4,10,11,12,13) { break }   # Interrupted / Locked / RimssClosed / NotLoggedIn / RimssBusy: stop the week
  $ds = Join-Path (Split-Path -Parent $here) ($d.ToString('yyyy-MM-dd') + '\_run_status.json')
  if ((Test-Path $ds) -and ((Get-Content $ds -Raw | ConvertFrom-Json).Result -eq 'SkippedByUser')) { $results[-1] | Add-Member NoteProperty Result 'SkippedByUser'; break }   # Kelly pressed 'Skip today' on the countdown: skip the whole week
}
$st = [pscustomobject]@{ RunAt = (Get-Date).ToString('s'); WeekStart = $mon.ToString('yyyy-MM-dd'); Days = $results }
New-Item -ItemType Directory -Force "$here\status" | Out-Null
$st | ConvertTo-Json -Depth 4 | Set-Content "$here\status\last_weekly.json" -Encoding UTF8
