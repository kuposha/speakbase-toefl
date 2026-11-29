param([switch]$RequireSetupHeadroom)
$ErrorActionPreference = 'Stop'
# Read-only Windows diagnostics. No installation, model pull, stress test,
# settings change, sensor driver or external request.
$os = Get-CimInstance Win32_OperatingSystem
$computer = Get-CimInstance Win32_ComputerSystem
$systemDrive = Get-CimInstance Win32_LogicalDisk -Filter ("DeviceID='" + $env:SystemDrive + "'")
$projectDrive = Get-Item -LiteralPath $PSScriptRoot
$freeGiB = [math]::Round(($os.FreePhysicalMemory * 1KB) / 1GB, 2)
$totalGiB = [math]::Round($computer.TotalPhysicalMemory / 1GB, 2)
$systemFreeGiB = [math]::Round($systemDrive.FreeSpace / 1GB, 2)
$projectFreeGiB = if ($null -ne $projectDrive.PSDrive.Free) { [math]::Round($projectDrive.PSDrive.Free / 1GB, 2) } else { $null }
Write-Host "Physical RAM (GiB): $totalGiB; currently free: $freeGiB"
Write-Host "Logical processors: $($computer.NumberOfLogicalProcessors)"
Write-Host "System drive free (GiB): $systemFreeGiB; project drive free: $projectFreeGiB"
Write-Host "Docker's actual virtual disk may be on another drive. Check its storage location separately."
$nvidia = Get-Command nvidia-smi -ErrorAction SilentlyContinue
if ($nvidia) {
  Write-Host 'NVIDIA GPU, total/free VRAM (MiB), GPU temperature (C):'
  & $nvidia.Source --query-gpu=name,memory.total,memory.free,temperature.gpu --format=csv,noheader,nounits
  if ($LASTEXITCODE -ne 0) { Write-Warning 'GPU telemetry unavailable; do not assume acceleration or safe temperatures.' }
} else { Write-Host 'NVIDIA telemetry unavailable; GPU and temperatures not verified.' }
if ($RequireSetupHeadroom) {
  if ($totalGiB -lt 15 -or $freeGiB -lt 6 -or $computer.NumberOfLogicalProcessors -lt 8) {
    throw 'Insufficient conservative RAM/CPU headroom. Close heavy programs and recheck; do not install a larger model.'
  }
  if ($systemFreeGiB -lt 15 -or $null -eq $projectFreeGiB -or $projectFreeGiB -lt 15) {
    throw 'Insufficient free disk headroom; check Docker disk location before downloads.'
  }
}
Write-Host 'Read-only check complete. These values do not prove thermal stability or model fit.'
