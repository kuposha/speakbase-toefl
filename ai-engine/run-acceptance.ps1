param(
  [ValidateSet('all','grammar','speaking','writing')][string]$Suite = 'all'
)
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if (-not (Test-Path '.env' -PathType Leaf)) { throw 'Private ai-engine/.env is missing. Configure and start the local service first.' }
$lines = @(Get-Content '.env' | Where-Object { $_ -match '^SPEAKBASE_AI_TOKEN=' })
if ($lines.Count -ne 1) { throw 'Expected exactly one SPEAKBASE_AI_TOKEN entry in .env.' }
$token = $lines[0].Substring('SPEAKBASE_AI_TOKEN='.Length).Trim()
if ($token.Length -lt 24 -or $token -eq 'replace-with-a-long-random-token') { throw 'Configure the real private token before acceptance.' }
$previous = [Environment]::GetEnvironmentVariable('SPEAKBASE_AI_TOKEN','Process')
$logs = Join-Path $PSScriptRoot 'acceptance-logs'
New-Item -ItemType Directory -Force -Path $logs | Out-Null
$out = Join-Path $logs ((Get-Date -Format 'yyyyMMdd-HHmmss-fff') + '-' + $Suite + '.jsonl')
try {
  $env:SPEAKBASE_AI_TOKEN = $token
  & python run_acceptance.py --suite $Suite --output $out
  $code = $LASTEXITCODE
  Write-Host "Private synthetic acceptance log: $out"
} finally {
  [Environment]::SetEnvironmentVariable('SPEAKBASE_AI_TOKEN',$previous,'Process')
}
exit $code
