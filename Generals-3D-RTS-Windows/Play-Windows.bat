@echo off
title Generals 3D RTS - Steppe Frontier
cd /d "%~dp0"
echo Starting Generals 3D RTS (Steppe Frontier)...

node -v >nul 2>nul
if %errorlevel%==0 (
  echo [OK] Launching built-in Node.js server...
  start /B "" node "%~dp0server.mjs"
  goto :OPEN_BROWSER
)

echo [OK] Launching built-in Windows PowerShell server (no Python/Node needed)...
start /B "" powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"

:OPEN_BROWSER
timeout /t 2 /nobreak >nul
if exist "%ProgramFiles%GoogleChromeApplicationchrome.exe" (
  start "" "%ProgramFiles%GoogleChromeApplicationchrome.exe" --app=http://127.0.0.1:48512 --start-maximized
) else if exist "%ProgramFiles(x86)%GoogleChromeApplicationchrome.exe" (
  start "" "%ProgramFiles(x86)%GoogleChromeApplicationchrome.exe" --app=http://127.0.0.1:48512 --start-maximized
) else if exist "%ProgramFiles(x86)%MicrosoftEdgeApplicationmsedge.exe" (
  start "" "%ProgramFiles(x86)%MicrosoftEdgeApplicationmsedge.exe" --app=http://127.0.0.1:48512 --start-maximized
) else if exist "%ProgramFiles%MicrosoftEdgeApplicationmsedge.exe" (
  start "" "%ProgramFiles%MicrosoftEdgeApplicationmsedge.exe" --app=http://127.0.0.1:48512 --start-maximized
) else (
  start "" "http://127.0.0.1:48512"
)
echo.
echo Game opened at http://127.0.0.1:48512
echo Close this window when you finish playing.
pause >nul
