# Renders every creative x size in ads.html to PNG using headless Chrome (falls back to Edge).
# Usage: powershell -ExecutionPolicy Bypass -File marketing/hiring-ads/render.ps1

$ErrorActionPreference = "Stop"
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$out = Join-Path $here "out"
New-Item -ItemType Directory -Force $out | Out-Null

$browser = @(
  "C:\Program Files\Google\Chrome\Application\chrome.exe",
  "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
  "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) { throw "Chrome or Edge not found." }

$page = "file:///" + ((Join-Path $here "ads.html") -replace "\\", "/")
$creatives = @("combined", "static", "tactical")
$sizes = @("1080x1080", "1080x1350", "1080x1920")

foreach ($c in $creatives) {
  foreach ($s in $sizes) {
    $w, $h = $s.Split("x")
    $file = Join-Path $out "guardium-hiring-$c-$s.png"
    $args = @(
      "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
      "--force-device-scale-factor=1", "--virtual-time-budget=6000",
      "--window-size=$w,$h", "`"--screenshot=$file`"", "`"$page`?creative=$c&size=$s`""
    )
    # Start-Process keeps Chrome's harmless stderr noise from aborting the script.
    Start-Process -FilePath $browser -ArgumentList $args -Wait -NoNewWindow -RedirectStandardError "$env:TEMP\guardium-render.log"
    Write-Host "Rendered $file"
  }
}
