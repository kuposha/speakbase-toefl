# SpeakBase staging-only operator test. Run in a local PowerShell window.
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$env:SB_STAGING_URL = 'https://gzjxvcrfrglhuwggyvlu.supabase.co'
Write-Host 'Only empty SpeakBase-Staging. No production data. No email will be sent.'
Write-Host 'Open Settings > API Keys for SpeakBase-Staging, never for the working project.'
$env:SB_STAGING_PUBLISHABLE_KEY = Read-Host 'Staging publishable key'
$secure = Read-Host 'Staging secret key or legacy service_role key (hidden; do not send in chat)' -AsSecureString
$ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
try {
  $env:SB_QA_SERVICE_KEY = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)
  & node "$PSScriptRoot/site/database/staging/live-operator-qa.cjs" --empty-staging-qa
  $exit = $LASTEXITCODE
} finally {
  [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
  Remove-Item Env:SB_QA_SERVICE_KEY -ErrorAction SilentlyContinue
  Remove-Item Env:SB_STAGING_PUBLISHABLE_KEY -ErrorAction SilentlyContinue
  Remove-Item Env:SB_STAGING_URL -ErrorAction SilentlyContinue
  $secure.Dispose()
}
exit $exit
