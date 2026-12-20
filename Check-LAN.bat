@echo off
setlocal
cd /d "%~dp0"
title Generals LAN server check
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0Check-LAN.ps1"
echo.
pause
