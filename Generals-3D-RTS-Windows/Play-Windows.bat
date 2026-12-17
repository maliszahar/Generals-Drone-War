@echo off
title Generals 3D RTS - Steppe Frontier
cd /d "%~dp0"
echo Starting Generals 3D RTS (Steppe Frontier)...

node -v >nul 2>nul
if %errorlevel%==0 (
  echo [OK] Launching built-in Node.js server...
  start /B "" node "%~dp0server.mjs"
  if exist "%~dp0LAN-Lobby\server.mjs" (
    echo [OK] Запуск LAN-лобі (режим "Боти") на порту 8080...
    start /B "" node "%~dp0LAN-Lobby\server.mjs"
  )
  goto :OPEN_BROWSER
)

echo [OK] Launching built-in Windows PowerShell server (no Python/Node needed)...
start /B "" powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"

:OPEN_BROWSER
timeout /t 2 /nobreak >nul
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" --app=http://127.0.0.1:48512 --start-fullscreen
) else if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" --app=http://127.0.0.1:48512 --start-fullscreen
) else if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" --app=http://127.0.0.1:48512 --start-fullscreen
) else if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" --app=http://127.0.0.1:48512 --start-fullscreen
) else (
  start "" "http://127.0.0.1:48512"
)
echo.
echo Game opened at http://127.0.0.1:48512
echo Close this window when you finish playing.
pause >nul
