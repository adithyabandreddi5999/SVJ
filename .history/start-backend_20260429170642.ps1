Set-Location -Path "$PSScriptRoot"
$venvRoot = "$PSScriptRoot\backend\.venv"
if (-not (Test-Path $venvRoot)) {
  python -m venv $venvRoot
}
& "$venvRoot\Scripts\Activate.ps1"
pip install -r "$PSScriptRoot\backend\requirements.txt"
$env:FLASK_ENV = "development"
if (-not $env:SECRET_KEY) { $env:SECRET_KEY = "change-me" }
if (-not $env:ADMIN_USER) { $env:ADMIN_USER = "admin" }
if (-not $env:ADMIN_PASS) { $env:ADMIN_PASS = "adminpass" }
python -m backend.app
