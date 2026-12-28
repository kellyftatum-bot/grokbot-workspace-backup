<#
.SYNOPSIS
  Creates / shows / removes the Windows scheduled task "Odin RIMSS Invoices".

  .\Install-Schedule.ps1              # preview only - prints what would be created, changes nothing
  .\Install-Schedule.ps1 -Install     # create or update the task
  .\Install-Schedule.ps1 -Uninstall   # remove the task

  Task: weekdays 8:30 AM, runs as Kelly, "Run only when user is logged on" (interactive - it needs the
  screen), normal (non-admin) rights. Extra trigger: when Kelly unlocks the PC - so if the PC was locked
  at 8:30 the job runs as soon as she unlocks. The script itself only proceeds between 08:25 and 12:00
  on business days and only if that day's invoices have not been completed yet, so the unlock trigger
  never causes a second run.
#>
[CmdletBinding()]
param([switch]$Install, [switch]$Uninstall, [string]$At = '8:30AM', [switch]$NoUnlockTrigger)

$ErrorActionPreference = 'Stop'
$TaskName = 'Odin RIMSS Invoices'
$Script = Join-Path $PSScriptRoot 'Export-RimssInvoices.ps1'
$User = "$env:USERDOMAIN\$env:USERNAME"      # SALESADMIN\kelly
$PowerShell = Join-Path $env:WINDIR 'System32\WindowsPowerShell\v1.0\powershell.exe'

if ($Uninstall) {
  if (Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue) { Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false; "Removed task '$TaskName'." }
  else { "Task '$TaskName' does not exist." }
  return
}
if (-not (Test-Path $Script)) { throw "Script not found: $Script" }

$argLine = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$Script`" -Scheduled"
$action = New-ScheduledTaskAction -Execute $PowerShell -Argument $argLine -WorkingDirectory $PSScriptRoot
$triggers = @(New-ScheduledTaskTrigger -Weekly -WeeksInterval 1 -DaysOfWeek Monday, Tuesday, Wednesday, Thursday, Friday -At $At)
# local wall-clock time (no UTC offset) so the run stays at 8:30 AM across daylight-saving changes
$triggers[0].StartBoundary = (Get-Date $At).ToString('yyyy-MM-ddTHH:mm:ss')
if (-not $NoUnlockTrigger) {
  $cls = Get-CimClass -Namespace 'Root/Microsoft/Windows/TaskScheduler' -ClassName 'MSFT_TaskSessionStateChangeTrigger'
  $triggers += New-CimInstance -CimClass $cls -ClientOnly -Property @{ StateChange = [uint32]8; UserId = $User; Enabled = $true }  # 8 = session unlock
}
$principal = New-ScheduledTaskPrincipal -UserId $User -LogonType Interactive -RunLevel Limited
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
  -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Hours 1)
$desc = 'Odin: exports the previous business day''s Sandy on-account invoices from RIMSS to OneDrive\Grok Bot\Invoices\<date>\ (PDFs + manifest.csv). Shows a 30-second warning first. Nothing is emailed by this task.'
$task = New-ScheduledTask -Action $action -Trigger $triggers -Principal $principal -Settings $settings -Description $desc

"Task name : $TaskName"
"Runs as   : $User  (only when logged on, normal rights)"
"Program   : $PowerShell"
"Arguments : $argLine"
"Triggers  : Mon-Fri at $At" + $(if (-not $NoUnlockTrigger) { ' + on unlock (catch-up; script self-limits to 08:25-12:00, once per day)' } else { '' })
if (-not $Install) { "`nPreview only - nothing was changed. Run again with -Install to create the task."; return }

Register-ScheduledTask -TaskName $TaskName -InputObject $task -Force | Out-Null
"Created/updated scheduled task '$TaskName'."
Get-ScheduledTask -TaskName $TaskName | Get-ScheduledTaskInfo | Select-Object TaskName, NextRunTime, LastRunTime, LastTaskResult | Format-List