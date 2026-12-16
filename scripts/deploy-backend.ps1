<#
.SYNOPSIS
  Builds and deploys the API to the MonsterASP.NET site with Web Deploy.

.DESCRIPTION
  1. Rebuilds the content packages (content/dist) so the API ships the latest course content.
  2. Runs the backend tests.
  3. Publishes self-contained (win-x64) with the tracked template profile.
  The Web Deploy password is read from $env:MONSTERASP_DEPLOY_PASSWORD (take it from the site's .publishSettings
  file or the MonsterASP control panel). It is never written to disk by this script.

  Database migrations are NOT applied by this script. Apply scripts/db/migrate-idempotent.sql after review
  (see DEPLOYMENT.md), or set Database__MigrateOnStartup=true in the hosting environment for one deployment.

.EXAMPLE
  $env:MONSTERASP_DEPLOY_PASSWORD = '<password>'; ./scripts/deploy-backend.ps1
#>
param([switch]$SkipTests, [switch]$WhatIf)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot

if (-not $env:MONSTERASP_DEPLOY_PASSWORD -and -not $WhatIf) { throw 'Set MONSTERASP_DEPLOY_PASSWORD first.' }

Push-Location (Join-Path $root 'scripts')
try { npx tsx content/build.ts; if ($LASTEXITCODE) { throw 'Content build failed' } } finally { Pop-Location }

if (-not $SkipTests) {
  dotnet test (Join-Path $root 'backend/GentleLanguages.Tests') -c Release
  if ($LASTEXITCODE) { throw 'Tests failed; not deploying.' }
}

$api = Join-Path $root 'backend/GentleLanguages.Api/GentleLanguages.Api.csproj'
$profile = Join-Path $root 'backend/GentleLanguages.Api/Properties/PublishProfiles/MonsterASP.template.pubxml'
$args = @('publish', $api, '-c', 'Release', "/p:PublishProfile=$profile")
if ($WhatIf) {
  # Local folder publish only (no upload) to verify the package.
  $args = @('publish', $api, '-c', 'Release', '-r', 'win-x64', '--self-contained', 'true', '-o', (Join-Path $root 'artifacts/api'))
} else {
  $args += "/p:Password=$($env:MONSTERASP_DEPLOY_PASSWORD)"
}
dotnet @args
if ($LASTEXITCODE) { throw 'Publish failed' }
Write-Host 'Done. Verify: https://gentle-languages.tryasp.net/api/health' -ForegroundColor Green
