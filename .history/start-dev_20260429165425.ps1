$root = $PSScriptRoot
$backend = "powershell -NoExit -Command `"& '$root\start-backend.ps1'`""
$frontend = "powershell -NoExit -Command `"& '$root\start-frontend.ps1'`""
Start-Process -FilePath powershell -ArgumentList "-NoExit", "-Command", "& '$root\start-backend.ps1'"
Start-Process -FilePath powershell -ArgumentList "-NoExit", "-Command", "& '$root\start-frontend.ps1'"
Write-Host "Started backend and frontend in new terminals."
