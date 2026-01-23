param(
  [switch]$NoInstall
)

$root = Split-Path -Path $MyInvocation.MyCommand.Definition -Parent
Write-Output "Starting Challenger (Windows) from: $root"

# Backend
Push-Location (Join-Path $root 'backend')
if (-not $NoInstall) {
  Write-Output 'Installing backend dependencies...'
  npm install
}
Write-Output 'Synchronizing database schema...'
node .\src\sync.js

Write-Output 'Starting backend in a new PowerShell window...'
Start-Process -FilePath powershell -ArgumentList '-NoExit','-Command','npm start' -WorkingDirectory (Get-Location)
Pop-Location

# Frontend
Push-Location (Join-Path $root 'frontend')
if (-not $NoInstall) {
  Write-Output 'Installing frontend dependencies...'
  npm install
}
# ensure Vite has API base
if (-not (Test-Path .env)) {
  "VITE_API_BASE=http://localhost:3000/api" | Out-File -Encoding utf8 .env
}
Write-Output 'Starting frontend in a new PowerShell window...'
Start-Process -FilePath powershell -ArgumentList '-NoExit','-Command','npm run dev' -WorkingDirectory (Get-Location)
Pop-Location

Write-Output 'Started backend: http://localhost:3000 and frontend: http://localhost:5173'
Write-Output 'Use Ctrl+C in the opened windows to stop each server.'
