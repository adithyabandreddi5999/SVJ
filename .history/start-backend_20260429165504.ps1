Set-Location -Path "$PSScriptRoot\backend"
if (-not (Test-Path ".\.venv")) {
  python -m venv .venv
}
& .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:FLASK_ENV = "development"
if (-not $env:SECRET_KEY) { $env:SECRET_KEY = "change-me" }
if (-not $env:ADMIN_USER) { $env:ADMIN_USER = "admin" }
if (-not $env:ADMIN_PASS) { $env:ADMIN_PASS = "adminpass" }
python app.py
