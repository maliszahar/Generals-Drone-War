@echo off
cd /d "%~dp0"
net session >nul 2>&1
if errorlevel 1 (
  echo Asking Windows for administrator rights...
  powershell -NoProfile -ExecutionPolicy Bypass -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
  exit /b
)
echo Administrator rights OK.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0Allow-LAN-Firewall.ps1"
echo.
pause
