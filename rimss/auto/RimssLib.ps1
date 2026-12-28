<#
  RimssLib.ps1 - helper library for the Odin RIMSS invoice robot.
  Built-in Windows components only: PowerShell 5.1, .NET Framework, user32 P/Invoke,
  Windows.Media.Ocr (OCR) and Windows.Data.Pdf (PDF render) via WinRT.
  Dot-source this file:  . "$PSScriptRoot\RimssLib.ps1"
#>

Add-Type -AssemblyName System.Windows.Forms, System.Drawing
Add-Type -AssemblyName System.Runtime.WindowsRuntime
Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes

if (-not ('RimssNative' -as [type])) {
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
using System.Text;

public class RimssNative {
  public struct RECT { public int L, T, R, B; }
  public struct POINT { public int X, Y; }
  [StructLayout(LayoutKind.Sequential)] public struct LASTINPUTINFO { public uint cbSize; public uint dwTime; }
  public delegate bool EnumProc(IntPtr h, IntPtr l);

  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumProc cb, IntPtr l);
  [DllImport("user32.dll")] public static extern bool EnumChildWindows(IntPtr p, EnumProc cb, IntPtr l);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetClassName(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern IntPtr SendMessageTimeout(IntPtr h, uint msg, IntPtr w, StringBuilder l, uint flags, uint timeout, out IntPtr res);
  [DllImport("user32.dll")] public static extern IntPtr SendMessageTimeout(IntPtr h, uint msg, IntPtr w, IntPtr l, uint flags, uint timeout, out IntPtr res);
  [DllImport("user32.dll")] public static extern bool PostMessage(IntPtr h, uint msg, IntPtr w, IntPtr l);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] public static extern bool IsWindowEnabled(IntPtr h);
  [DllImport("user32.dll")] public static extern bool IsWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll")] public static extern bool IsZoomed(IntPtr h);
  [DllImport("user32.dll")] public static extern IntPtr GetParent(IntPtr h);
  [DllImport("user32.dll")] public static extern IntPtr GetWindow(IntPtr h, uint cmd);
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool BringWindowToTop(IntPtr h);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int cmd);
  [DllImport("user32.dll")] public static extern bool AttachThreadInput(uint a, uint b, bool attach);
  [DllImport("kernel32.dll")] public static extern uint GetCurrentThreadId();
  [DllImport("user32.dll")] public static extern void keybd_event(byte vk, byte scan, uint flags, UIntPtr extra);
  [DllImport("user32.dll")] public static extern void mouse_event(uint flags, int dx, int dy, uint data, UIntPtr extra);
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] public static extern bool GetCursorPos(out POINT p);
  [DllImport("user32.dll")] public static extern bool PrintWindow(IntPtr h, IntPtr hdc, uint flags);
  [DllImport("user32.dll")] public static extern bool GetLastInputInfo(ref LASTINPUTINFO lii);
  [DllImport("user32.dll")] public static extern IntPtr OpenInputDesktop(uint flags, bool inherit, uint access);
  [DllImport("user32.dll")] public static extern bool CloseDesktop(IntPtr h);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern bool GetUserObjectInformation(IntPtr h, int index, StringBuilder info, int len, out int needed);
  [DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint flags);
  [DllImport("user32.dll")] public static extern IntPtr GetDesktopWindow();
  [DllImport("user32.dll")] public static extern IntPtr WindowFromPoint(POINT p);
  [DllImport("user32.dll")] public static extern IntPtr GetAncestor(IntPtr h, uint flags);
  public static uint PidAtPoint(int x, int y) { var p = new POINT(); p.X = x; p.Y = y; IntPtr h = WindowFromPoint(p); if (h == IntPtr.Zero) return 0; return PidOf(h); }

  public static string ClassOf(IntPtr h) { var sb = new StringBuilder(256); GetClassName(h, sb, 256); return sb.ToString(); }
  public static string TitleOf(IntPtr h) { var sb = new StringBuilder(512); GetWindowText(h, sb, 512); return sb.ToString(); }
  // WM_GETTEXT works across processes for child controls (EDIT, WinForms controls)
  public static string TextOf(IntPtr h) {
    IntPtr r; SendMessageTimeout(h, 0x000E, IntPtr.Zero, IntPtr.Zero, 2, 1000, out r);
    int n = (int)r; if (n <= 0) return "";
    var sb = new StringBuilder(n + 2); SendMessageTimeout(h, 0x000D, (IntPtr)(n + 1), sb, 2, 1000, out r);
    return sb.ToString();
  }
  public static uint PidOf(IntPtr h) { uint p; GetWindowThreadProcessId(h, out p); return p; }
  public static List<IntPtr> TopWindows() { var l = new List<IntPtr>(); EnumWindows((h, x) => { l.Add(h); return true; }, IntPtr.Zero); return l; }
  public static List<IntPtr> Children(IntPtr p) { var l = new List<IntPtr>(); EnumChildWindows(p, (h, x) => { l.Add(h); return true; }, IntPtr.Zero); return l; }
  public static RECT RectOf(IntPtr h) { RECT r; GetWindowRect(h, out r); return r; }

  public static string InputDesktopName() {
    IntPtr d = OpenInputDesktop(0, false, 0x0001); // DESKTOP_READOBJECTS
    if (d == IntPtr.Zero) return null;
    try { var sb = new StringBuilder(256); int need; GetUserObjectInformation(d, 2, sb, 512, out need); return sb.ToString(); }
    finally { CloseDesktop(d); }
  }
  public static uint IdleMs() { var l = new LASTINPUTINFO(); l.cbSize = (uint)Marshal.SizeOf(l); GetLastInputInfo(ref l); return (uint)Environment.TickCount - l.dwTime; }
  public static uint LastInputTick() { var l = new LASTINPUTINFO(); l.cbSize = (uint)Marshal.SizeOf(l); GetLastInputInfo(ref l); return l.dwTime; }

  public static Bitmap CaptureScreen(int x, int y, int w, int h) {
    var b = new Bitmap(w, h, PixelFormat.Format32bppArgb);
    using (var g = Graphics.FromImage(b)) { g.CopyFromScreen(x, y, 0, 0, new Size(w, h)); }
    return b;
  }
  // PW_RENDERFULLCONTENT = 2 : captures the window even when it is covered by other windows
  public static Bitmap CaptureWindow(IntPtr h) {
    RECT r; GetWindowRect(h, out r);
    int w = Math.Max(1, r.R - r.L), hh = Math.Max(1, r.B - r.T);
    var b = new Bitmap(w, hh, PixelFormat.Format32bppArgb);
    using (var g = Graphics.FromImage(b)) { IntPtr dc = g.GetHdc(); PrintWindow(h, dc, 2); g.ReleaseHdc(dc); }
    return b;
  }
  public static Bitmap Scale(Bitmap src, double f) {
    int w = (int)(src.Width * f), h = (int)(src.Height * f);
    var b = new Bitmap(w, h, PixelFormat.Format32bppArgb);
    using (var g = Graphics.FromImage(b)) {
      g.InterpolationMode = System.Drawing.Drawing2D.InterpolationMode.HighQualityBicubic;
      g.PixelOffsetMode = System.Drawing.Drawing2D.PixelOffsetMode.HighQuality;
      g.DrawImage(src, 0, 0, w, h);
    }
    return b;
  }
}
"@
}
[void][RimssNative]::SetProcessDPIAware()

# ----------------------------------------------------------------- logging
$script:LogFile = $null
$script:ShotDir = $null
function Initialize-Log([string]$LogDir, [string]$ShotDirPath) {
  New-Item -ItemType Directory -Force -Path $LogDir, $ShotDirPath | Out-Null
  $script:LogFile = Join-Path $LogDir ("run_{0}.log" -f (Get-Date -Format 'yyyyMMdd_HHmmss'))
  $script:ShotDir = $ShotDirPath
  return $script:LogFile
}
function Write-Log([string]$Message, [string]$Level = 'INFO') {
  $line = "{0} [{1}] {2}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss.fff'), $Level, $Message
  if ($script:LogFile) { Add-Content -LiteralPath $script:LogFile -Value $line -Encoding UTF8 }
  Write-Host $line
}
function Save-Shot([string]$Name, [IntPtr]$Hwnd = [IntPtr]::Zero) {
  if (-not $script:ShotDir) { return $null }
  try {
    $safe = ($Name -replace '[^\w\-\.]', '_')
    $path = Join-Path $script:ShotDir ("{0}_{1}.png" -f (Get-Date -Format 'yyyyMMdd_HHmmss_fff'), $safe)
    if ($Hwnd -ne [IntPtr]::Zero) { $bmp = [RimssNative]::CaptureWindow($Hwnd) }
    else { $vs = [System.Windows.Forms.SystemInformation]::VirtualScreen; $bmp = [RimssNative]::CaptureScreen($vs.X, $vs.Y, $vs.Width, $vs.Height) }
    $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose()
    Write-Log "Screenshot saved: $path"
    return $path
  } catch { Write-Log "Screenshot failed: $_" 'WARN'; return $null }
}

# ----------------------------------------------------------------- WinRT helpers
$null = [Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType = WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics, ContentType = WindowsRuntime]
$null = [Windows.Graphics.Imaging.SoftwareBitmap, Windows.Graphics, ContentType = WindowsRuntime]
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime]
$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime]
$null = [Windows.Globalization.Language, Windows.Globalization, ContentType = WindowsRuntime]
$script:AsTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
$script:AsTaskAction = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' })[0]
function Wait-WinRT($Op, [type]$ResultType) {
  $t = $script:AsTaskGeneric.MakeGenericMethod($ResultType).Invoke($null, @($Op))
  if (-not $t.Wait(30000)) { throw "WinRT operation timed out" }
  return $t.Result
}
function Wait-WinRTAction($Op) {
  $t = $script:AsTaskAction.Invoke($null, @($Op))
  if (-not $t.Wait(30000)) { throw "WinRT action timed out" }
}
$script:OcrEngine = $null
function Get-OcrEngine {
  if (-not $script:OcrEngine) {
    $lang = New-Object Windows.Globalization.Language 'en-US'
    if ([Windows.Media.Ocr.OcrEngine]::IsLanguageSupported($lang)) { $script:OcrEngine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage($lang) }
    if (-not $script:OcrEngine) { $script:OcrEngine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages() }
    if (-not $script:OcrEngine) { throw "Windows OCR engine is not available (no OCR language pack installed)" }
  }
  return $script:OcrEngine
}
function ConvertTo-SoftwareBitmap([System.Drawing.Bitmap]$Bitmap) {
  $ms = New-Object System.IO.MemoryStream
  $Bitmap.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png); $ms.Position = 0
  $ras = [System.IO.WindowsRuntimeStreamExtensions]::AsRandomAccessStream($ms)
  $dec = Wait-WinRT ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($ras)) ([Windows.Graphics.Imaging.BitmapDecoder])
  return (Wait-WinRT ($dec.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap]))
}

# ----------------------------------------------------------------- OCR
# Returns an array of lines: @{ Text; X; Y; W; H; Words = @(@{Text;X;Y;W;H}) } in SCREEN pixels
# ($OffsetX/$OffsetY = screen position of the bitmap's top-left corner).
function Invoke-Ocr([System.Drawing.Bitmap]$Bitmap, [double]$Scale = 2.0, [int]$OffsetX = 0, [int]$OffsetY = 0) {
  $eng = Get-OcrEngine
  $src = $Bitmap
  if ($Scale -ne 1.0) { $src = [RimssNative]::Scale($Bitmap, $Scale) }
  $max = [Windows.Media.Ocr.OcrEngine]::MaxImageDimension
  if ($src.Width -gt $max -or $src.Height -gt $max) { throw "Image too large for OCR ($($src.Width)x$($src.Height))" }
  try {
    $sb = ConvertTo-SoftwareBitmap $src
    $res = Wait-WinRT ($eng.RecognizeAsync($sb)) ([Windows.Media.Ocr.OcrResult])
  } finally { if ($Scale -ne 1.0) { $src.Dispose() } }
  $lines = New-Object System.Collections.ArrayList
  foreach ($l in $res.Lines) {
    $words = New-Object System.Collections.ArrayList
    foreach ($w in $l.Words) {
      $r = $w.BoundingRect
      [void]$words.Add([pscustomobject]@{
          Text = $w.Text
          X = [int]($r.X / $Scale) + $OffsetX; Y = [int]($r.Y / $Scale) + $OffsetY
          W = [int]($r.Width / $Scale); H = [int]($r.Height / $Scale) })
    }
    if ($words.Count -eq 0) { continue }
    $x1 = ($words | Measure-Object X -Minimum).Minimum; $y1 = ($words | Measure-Object Y -Minimum).Minimum
    $x2 = ($words | ForEach-Object { $_.X + $_.W } | Measure-Object -Maximum).Maximum
    $y2 = ($words | ForEach-Object { $_.Y + $_.H } | Measure-Object -Maximum).Maximum
    [void]$lines.Add([pscustomobject]@{ Text = $l.Text; X = $x1; Y = $y1; W = $x2 - $x1; H = $y2 - $y1; Words = @($words) })
  }
  return , @($lines)
}
function Get-OcrOfRect([int]$X, [int]$Y, [int]$W, [int]$H, [double]$Scale = 2.0) {
  $bmp = [RimssNative]::CaptureScreen($X, $Y, $W, $H)
  try { return (Invoke-Ocr -Bitmap $bmp -Scale $Scale -OffsetX $X -OffsetY $Y) } finally { $bmp.Dispose() }
}
function Get-OcrOfWindow([IntPtr]$Hwnd, [double]$Scale = 2.0, [switch]$Background) {
  $r = [RimssNative]::RectOf($Hwnd)
  if ($Background) {
    $bmp = [RimssNative]::CaptureWindow($Hwnd)
    try { return (Invoke-Ocr -Bitmap $bmp -Scale $Scale -OffsetX $r.L -OffsetY $r.T) } finally { $bmp.Dispose() }
  }
  # clip to the visible virtual screen
  $vs = [System.Windows.Forms.SystemInformation]::VirtualScreen
  $x = [Math]::Max($r.L, $vs.X); $y = [Math]::Max($r.T, $vs.Y)
  $x2 = [Math]::Min($r.R, $vs.Right); $y2 = [Math]::Min($r.B, $vs.Bottom)
  return (Get-OcrOfRect -X $x -Y $y -W ($x2 - $x) -H ($y2 - $y) -Scale $Scale)
}
# Find a phrase (regex, case-insensitive) made of 1..N consecutive words on one OCR line.
# Returns matches sorted top-to-bottom with screen rect + center.
function Find-OcrText($Lines, [string]$Pattern, [int]$MinY = -99999, [int]$MaxY = 99999, [int]$MinX = -99999, [int]$MaxX = 99999) {
  $rx = New-Object System.Text.RegularExpressions.Regex ('^(?:' + $Pattern + ')$'), 'IgnoreCase'
  $found = New-Object System.Collections.ArrayList
  foreach ($ln in $Lines) {
    $ws = $ln.Words
    for ($i = 0; $i -lt $ws.Count; $i++) {
      $txt = ''
      for ($j = $i; $j -lt [Math]::Min($ws.Count, $i + 8); $j++) {
        $txt = if ($j -eq $i) { $ws[$j].Text } else { $txt + ' ' + $ws[$j].Text }
        if ($rx.IsMatch($txt)) {
          $x1 = $ws[$i].X; $y1 = ($ws[$i..$j] | Measure-Object Y -Minimum).Minimum
          $x2 = $ws[$j].X + $ws[$j].W; $y2 = ($ws[$i..$j] | ForEach-Object { $_.Y + $_.H } | Measure-Object -Maximum).Maximum
          $cx = [int](($x1 + $x2) / 2); $cy = [int](($y1 + $y2) / 2)
          if ($cy -ge $MinY -and $cy -le $MaxY -and $cx -ge $MinX -and $cx -le $MaxX) {
            [void]$found.Add([pscustomobject]@{ Text = $txt; Line = $ln.Text; X = $x1; Y = $y1; W = $x2 - $x1; H = $y2 - $y1; CX = $cx; CY = $cy })
          }
          break
        }
      }
    }
  }
  return , @($found | Sort-Object CY, CX)
}
function Get-OcrAllText($Lines) { return (($Lines | ForEach-Object { $_.Text }) -join "`n") }

# ----------------------------------------------------------------- windows
function Get-RimssProcess { Get-Process -Name 'RIMSS.WinNetStar' -ErrorAction SilentlyContinue | Select-Object -First 1 }
function Get-ProcessTopWindows([int]$ProcessId, [switch]$IncludeHidden) {
  $out = New-Object System.Collections.ArrayList
  foreach ($h in [RimssNative]::TopWindows()) {
    if ([RimssNative]::PidOf($h) -ne $ProcessId) { continue }
    $vis = [RimssNative]::IsWindowVisible($h)
    if (-not $vis -and -not $IncludeHidden) { continue }
    $r = [RimssNative]::RectOf($h)
    [void]$out.Add([pscustomobject]@{ Hwnd = $h; Title = [RimssNative]::TitleOf($h); Class = [RimssNative]::ClassOf($h)
        L = $r.L; T = $r.T; W = $r.R - $r.L; H = $r.B - $r.T; Visible = $vis; Owner = [RimssNative]::GetWindow($h, 4) })
  }
  return , @($out)
}
function Get-ChildControls([IntPtr]$Parent, [switch]$IncludeHidden) {
  $out = New-Object System.Collections.ArrayList
  foreach ($h in [RimssNative]::Children($Parent)) {
    $vis = [RimssNative]::IsWindowVisible($h)
    if (-not $vis -and -not $IncludeHidden) { continue }
    $r = [RimssNative]::RectOf($h)
    if (($r.R - $r.L) -le 0 -or ($r.B - $r.T) -le 0) { continue }
    $cls = [RimssNative]::ClassOf($h)
    [void]$out.Add([pscustomobject]@{ Hwnd = $h; Class = $cls; Text = [RimssNative]::TextOf($h)
        L = $r.L; T = $r.T; W = $r.R - $r.L; H = $r.B - $r.T; CX = [int](($r.L + $r.R) / 2); CY = [int](($r.T + $r.B) / 2)
        IsEdit = ($cls -match '\.EDIT\.|^Edit$'); Enabled = [RimssNative]::IsWindowEnabled($h) })
  }
  return , @($out)
}
function Find-Control([IntPtr]$Parent, [string]$TextPattern, [string]$ClassPattern = '.') {
  $c = Get-ChildControls $Parent | Where-Object { $_.Text -match $TextPattern -and $_.Class -match $ClassPattern }
  return , @($c)
}
# EDIT control to the right of a label/point on the same row (labels are often drawn, so they come from OCR)
function Find-EditRightOf([IntPtr]$Parent, [int]$X, [int]$CY, [int]$MaxDistance = 400, [int]$RowTolerance = 9) {
  $edits = Get-ChildControls $Parent | Where-Object { $_.IsEdit -and [Math]::Abs($_.CY - $CY) -le $RowTolerance -and $_.L -ge ($X - 5) -and ($_.L - $X) -le $MaxDistance }
  return ($edits | Sort-Object L | Select-Object -First 1)
}
function Get-MdiClient([IntPtr]$Main) { Get-ChildControls $Main | Where-Object { $_.Class -match 'MDICLIENT' } | Select-Object -First 1 }
function Get-MdiChildren([IntPtr]$Main) {
  $mdi = Get-MdiClient $Main
  if (-not $mdi) { return , @() }
  $kids = foreach ($h in [RimssNative]::Children($mdi.Hwnd)) { if ([RimssNative]::GetParent($h) -eq $mdi.Hwnd) {
        [pscustomobject]@{ Hwnd = $h; Title = [RimssNative]::TextOf($h); Visible = [RimssNative]::IsWindowVisible($h); Rect = [RimssNative]::RectOf($h) } } }
  return , @($kids)
}
function Test-WindowAlive([IntPtr]$Hwnd) { return ([RimssNative]::IsWindow($Hwnd) -and [RimssNative]::IsWindowVisible($Hwnd)) }
function Close-WindowGracefully([IntPtr]$Hwnd) { [void][RimssNative]::PostMessage($Hwnd, 0x0010, [IntPtr]::Zero, [IntPtr]::Zero) } # WM_CLOSE

# Bring a window to the foreground reliably (ALT tap defeats the foreground lock)
function Set-Foreground([IntPtr]$Hwnd, [switch]$Maximize) {
  if ([RimssNative]::IsIconic($Hwnd)) { [void][RimssNative]::ShowWindow($Hwnd, 9) }   # SW_RESTORE
  if ($Maximize -and -not [RimssNative]::IsZoomed($Hwnd)) { [void][RimssNative]::ShowWindow($Hwnd, 3) } # SW_MAXIMIZE
  for ($i = 0; $i -lt 5; $i++) {
    if ([RimssNative]::GetForegroundWindow() -eq $Hwnd) { return $true }
    [RimssNative]::keybd_event(0x12, 0, 0, [UIntPtr]::Zero); [RimssNative]::keybd_event(0x12, 0, 2, [UIntPtr]::Zero)
    [void][RimssNative]::BringWindowToTop($Hwnd); [void][RimssNative]::SetForegroundWindow($Hwnd)
    Start-Sleep -Milliseconds 300
  }
  return ([RimssNative]::GetForegroundWindow() -eq $Hwnd)
}

# ----------------------------------------------------------------- session / safety
function Test-SessionLocked {
  $name = [RimssNative]::InputDesktopName()
  if ($null -eq $name -or $name -ne 'Default') { return $true }
  $logon = Get-Process -Name LogonUI -ErrorAction SilentlyContinue | Where-Object { $_.SessionId -eq (Get-Process -Id $PID).SessionId }
  if ($logon) { return $true }
  return $false
}
function Enable-KeepAwake { [void][RimssNative]::SetThreadExecutionState([uint32]'0x80000003') } # CONTINUOUS|SYSTEM|DISPLAY
function Disable-KeepAwake { [void][RimssNative]::SetThreadExecutionState([uint32]'0x80000000') }

# User-activity guard: our own inputs update LastInputInfo, so we remember the tick right after each
# synthetic input. If the tick moves while we are not sending input, a person touched the mouse/keyboard.
$script:ExpectedCursor = $null
$script:OwnInputTick = 0
function Register-OwnInput {
  Start-Sleep -Milliseconds 60
  $script:OwnInputTick = [RimssNative]::LastInputTick()
  $p = New-Object RimssNative+POINT; [void][RimssNative]::GetCursorPos([ref]$p); $script:ExpectedCursor = $p
}
function Assert-NoUserActivity([string]$Step) {
  if ($script:OwnInputTick -eq 0) { return }
  $now = [RimssNative]::LastInputTick()
  $p = New-Object RimssNative+POINT; [void][RimssNative]::GetCursorPos([ref]$p)
  $moved = $script:ExpectedCursor -and ([Math]::Abs($p.X - $script:ExpectedCursor.X) -gt 3 -or [Math]::Abs($p.Y - $script:ExpectedCursor.Y) -gt 3)
  if ($moved -or ($now - $script:OwnInputTick) -gt 400) {
    throw [System.OperationCanceledException]::new("Someone used the mouse/keyboard during step '$Step' - stopping so we don't fight over the screen.")
  }
}

# ----------------------------------------------------------------- input (mouse/keyboard)
$script:GuardPid = 0   # when set, clicks/keys are refused unless they land on this process
function Invoke-Click([int]$X, [int]$Y, [switch]$Double, [switch]$Right, [string]$Why = '') {
  Assert-NoUserActivity "before click $Why"
  if ($script:GuardPid -ne 0) {
    $owner = [RimssNative]::PidAtPoint($X, $Y)
    if ($owner -ne $script:GuardPid) { throw "Refusing click at $X,$Y ($Why): the window under that point belongs to process $owner, not RIMSS." }
  }
  Write-Log ("Click{0}{1} at {2},{3} {4}" -f $(if ($Double) { ' (double)' }), $(if ($Right) { ' (right)' }), $X, $Y, $Why)
  [void][RimssNative]::SetCursorPos($X, $Y); Start-Sleep -Milliseconds 120
  $down = if ($Right) { 0x0008 } else { 0x0002 }; $up = if ($Right) { 0x0010 } else { 0x0004 }
  [RimssNative]::mouse_event($down, 0, 0, 0, [UIntPtr]::Zero); Start-Sleep -Milliseconds 40; [RimssNative]::mouse_event($up, 0, 0, 0, [UIntPtr]::Zero)
  if ($Double) { Start-Sleep -Milliseconds 70; [RimssNative]::mouse_event($down, 0, 0, 0, [UIntPtr]::Zero); Start-Sleep -Milliseconds 40; [RimssNative]::mouse_event($up, 0, 0, 0, [UIntPtr]::Zero) }
  Register-OwnInput
}
function Move-Mouse([int]$X, [int]$Y) { [void][RimssNative]::SetCursorPos($X, $Y); Register-OwnInput }
function ConvertTo-SendKeysLiteral([string]$Text) { return ([regex]::Replace($Text, '[+^%~(){}\[\]]', { param($m) '{' + $m.Value + '}' })) }
function Send-Keys([string]$Keys, [string]$Why = '') {
  Assert-NoUserActivity "before keys $Why"
  if ($script:GuardPid -ne 0) {
    $fgPid = [RimssNative]::PidOf([RimssNative]::GetForegroundWindow())
    if ($fgPid -ne $script:GuardPid) { throw "Refusing to type ($Why): the foreground window belongs to process $fgPid, not RIMSS." }
  }
  Write-Log "Keys: $Keys $Why"
  [System.Windows.Forms.SendKeys]::SendWait($Keys); Register-OwnInput
}
function Send-Text([string]$Text, [string]$Why = '') { Send-Keys (ConvertTo-SendKeysLiteral $Text) $Why }

# ----------------------------------------------------------------- waiting
function Wait-Until([scriptblock]$Condition, [int]$TimeoutSec = 15, [int]$PollMs = 400, [string]$What = 'condition') {
  $sw = [Diagnostics.Stopwatch]::StartNew()
  while ($sw.Elapsed.TotalSeconds -lt $TimeoutSec) {
    $r = & $Condition
    if ($r) { return $r }
    Start-Sleep -Milliseconds $PollMs
  }
  return $null
}
function Wait-NewTopWindow([int]$ProcessId, $Before, [string]$TitlePattern = '.', [int]$TimeoutSec = 20) {
  $beforeSet = @{}; foreach ($b in $Before) { $beforeSet[[int64]$b.Hwnd] = 1 }
  return (Wait-Until -TimeoutSec $TimeoutSec -What "window $TitlePattern" -Condition {
      Get-ProcessTopWindows $ProcessId | Where-Object { -not $beforeSet.ContainsKey([int64]$_.Hwnd) -and $_.Title -match $TitlePattern -and $_.W -gt 20 -and $_.H -gt 20 } | Select-Object -First 1 })
}
function Wait-OcrInRect([int]$X, [int]$Y, [int]$W, [int]$H, [string]$Pattern, [int]$TimeoutSec = 15, [double]$Scale = 2.0, [int]$MinY = -99999, [int]$MaxY = 99999) {
  return (Wait-Until -TimeoutSec $TimeoutSec -PollMs 600 -What "text $Pattern" -Condition {
      $lines = Get-OcrOfRect -X $X -Y $Y -W $W -H $H -Scale $Scale
      $m = Find-OcrText $lines $Pattern -MinY $MinY -MaxY $MaxY
      if ($m.Count -gt 0) { $m[0] } })
}

# ----------------------------------------------------------------- PDF verification (Windows.Data.Pdf)
function Get-PdfFirstPageOcrText([string]$Path, [int]$RenderWidth = 2400) {
  $file = Wait-WinRT ([Windows.Storage.StorageFile]::GetFileFromPathAsync($Path)) ([Windows.Storage.StorageFile])
  $doc = Wait-WinRT ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($file)) ([Windows.Data.Pdf.PdfDocument])
  $page = $doc.GetPage(0)
  $opts = New-Object Windows.Data.Pdf.PdfPageRenderOptions
  $opts.DestinationWidth = $RenderWidth
  $opts.DestinationHeight = [uint32]([double]$RenderWidth * $page.Size.Height / $page.Size.Width)
  $stream = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
  Wait-WinRTAction ($page.RenderToStreamAsync($stream, $opts))
  $dec = Wait-WinRT ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
  $sb = Wait-WinRT ($dec.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
  $res = Wait-WinRT ((Get-OcrEngine).RecognizeAsync($sb)) ([Windows.Media.Ocr.OcrResult])
  $page.Dispose()
  return [pscustomobject]@{ PageCount = $doc.PageCount; Text = (($res.Lines | ForEach-Object { $_.Text }) -join "`n") }
}
function Test-PdfFile([string]$Path, [int]$MinBytes = 5000) {
  if (-not (Test-Path -LiteralPath $Path)) { return $false }
  $fi = Get-Item -LiteralPath $Path
  if ($fi.Length -lt $MinBytes) { return $false }
  $fs = [System.IO.File]::OpenRead($Path); try { $buf = New-Object byte[] 5; [void]$fs.Read($buf, 0, 5) } finally { $fs.Close() }
  return ([System.Text.Encoding]::ASCII.GetString($buf) -eq '%PDF-')
}
# OCR-tolerant digit normalisation (O->0, I/l/|->1, S->5, B->8) for comparing numbers read by OCR
function ConvertTo-OcrDigits([string]$s) { return (($s.ToUpper() -replace 'O', '0' -replace '[IL|]', '1' -replace 'S', '5' -replace 'B', '8') -replace '[^0-9]', '') }

# ----------------------------------------------------------------- business days
function Get-NthWeekday([int]$Year, [int]$Month, [DayOfWeek]$Dow, [int]$N) {
  if ($N -gt 0) { $d = Get-Date -Year $Year -Month $Month -Day 1; while ($d.DayOfWeek -ne $Dow) { $d = $d.AddDays(1) }; return $d.AddDays(7 * ($N - 1)).Date }
  $d = (Get-Date -Year $Year -Month $Month -Day 1).AddMonths(1).AddDays(-1); while ($d.DayOfWeek -ne $Dow) { $d = $d.AddDays(-1) }; return $d.Date
}
function Get-Observed([datetime]$d) { if ($d.DayOfWeek -eq 'Saturday') { return $d.AddDays(-1).Date }; if ($d.DayOfWeek -eq 'Sunday') { return $d.AddDays(1).Date }; return $d.Date }
# Returns hashtable date->name for the enabled holidays of a year (observed dates).
function Get-BusinessHolidays([int]$Year, [string[]]$Enabled) {
  $all = [ordered]@{
    NewYearsDay          = { param($y) Get-Observed (Get-Date -Year $y -Month 1 -Day 1) }
    MLKDay               = { param($y) Get-NthWeekday $y 1 Monday 3 }
    PresidentsDay        = { param($y) Get-NthWeekday $y 2 Monday 3 }
    MemorialDay          = { param($y) Get-NthWeekday $y 5 Monday -1 }
    Juneteenth           = { param($y) Get-Observed (Get-Date -Year $y -Month 6 -Day 19) }
    IndependenceDay      = { param($y) Get-Observed (Get-Date -Year $y -Month 7 -Day 4) }
    PioneerDay           = { param($y) Get-Observed (Get-Date -Year $y -Month 7 -Day 24) }
    LaborDay             = { param($y) Get-NthWeekday $y 9 Monday 1 }
    ColumbusDay          = { param($y) Get-NthWeekday $y 10 Monday 2 }
    VeteransDay          = { param($y) Get-Observed (Get-Date -Year $y -Month 11 -Day 11) }
    Thanksgiving         = { param($y) Get-NthWeekday $y 11 Thursday 4 }
    DayAfterThanksgiving = { param($y) (Get-NthWeekday $y 11 Thursday 4).AddDays(1) }
    ChristmasEve         = { param($y) $d = Get-Date -Year $y -Month 12 -Day 24; if ($d.DayOfWeek -in 'Saturday','Sunday') { $null } else { $d.Date } }
    ChristmasDay         = { param($y) Get-Observed (Get-Date -Year $y -Month 12 -Day 25) }
  }
  $h = @{}
  foreach ($y in @($Year - 1, $Year, $Year + 1)) {
    foreach ($k in $all.Keys) {
      if ($Enabled -notcontains $k) { continue }
      $d = & $all[$k] $y
      if ($d -and $d.Year -eq $Year) { $h[$d.Date] = $k }
    }
  }
  return $h
}
function Test-BusinessDay([datetime]$Date, [string[]]$Enabled) {
  if ($Date.DayOfWeek -in 'Saturday', 'Sunday') { return $false }
  return -not (Get-BusinessHolidays $Date.Year $Enabled).ContainsKey($Date.Date)
}
function Get-PreviousBusinessDay([datetime]$Today, [string[]]$Enabled) {
  $d = $Today.Date.AddDays(-1)
  while (-not (Test-BusinessDay $d $Enabled)) { $d = $d.AddDays(-1) }
  return $d
}
