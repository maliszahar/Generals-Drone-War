@echo off
setlocal
cd /d "%~dp0"
title Generals LAN Firewall Helper
fltmc >nul 2>&1
if errorlevel 1 (
  echo Requesting administrator rights ^(UAC prompt: click Yes^)...
  powershell -NoProfile -ExecutionPolicy Bypass -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
  if errorlevel 1 (
    echo.
    echo Could not open the elevated window automatically.
    echo Right-click Allow-LAN-Firewall.bat and choose "Run as administrator".
    pause
  )
  exit /b
)
echo Administrator rights OK.
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0Allow-LAN-Firewall.ps1"
if errorlevel 1 (
  echo.
  echo PowerShell helper did not succeed. Trying the netsh fallback...
  netsh advfirewall firewall add rule name="Generals LAN 8080" dir=in action=allow protocol=TCP localport=8080 profile=private
)
echo.
echo Current rule state:
netsh advfirewall firewall show rule name="Generals LAN 8080"
echo.
echo Keep this window open only until you see the rule above; then close it with any key.
pause
