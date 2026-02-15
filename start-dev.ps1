# QHSConsultant - Start dev server (clean install + dev)
# Run: Right-click -> Run with PowerShell, or: .\start-dev.ps1

Set-Location $PSScriptRoot

Write-Host "Removing node_modules and package-lock.json..." -ForegroundColor Yellow
if (Test-Path node_modules) { Remove-Item -Recurse -Force node_modules }
if (Test-Path package-lock.json) { Remove-Item -Force package-lock.json }

Write-Host "Running npm install..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "npm install failed." -ForegroundColor Red
    exit 1
}

Write-Host "Starting dev server..." -ForegroundColor Green
Write-Host "Open http://localhost:3000 in your browser." -ForegroundColor Cyan
npm run dev
