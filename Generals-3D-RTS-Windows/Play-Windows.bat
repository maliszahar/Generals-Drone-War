@echo off
chcp 65001 >nul
setlocal
title Generals 3D RTS - Steppe Frontier
cd /d "%~dp0"

echo ============================================
echo   Generals 3D RTS (Steppe Frontier)
echo ============================================
echo.

node -v >nul 2>nul
if %errorlevel%==0 (
  echo [OK] Znaydeno Node.js:
  node -v
  echo.
  echo [..] Zapusk servera hry (port 48512)...
  start "Generals Game Server" /B node "%~dp0server.mjs" > "%~dp0server.log" 2>&1
  if exist "%~dp0LAN-Lobby\server.mjs" (
    echo [..] Zapusk LAN-lobi dlya botiv (port 8080)...
    start "Generals LAN Lobby" /B node "%~dp0LAN-Lobby\server.mjs" > "%~dp0lan-lobby.log" 2>&1
  )
  goto :WAIT_SERVER
)

echo [!] Node.js ne znaydeno u PATH.
echo     Rezhym "BiY proty botiv" potrebuye Node.js 20+.
echo     Zavantazh Node.js LTS: https://nodejs.org
echo     Potim peresapusty tsyi .bat
echo.
echo [..] Zapusk hry cherez vbudovanyy PowerShell-server (bez botiv)...
start "Generals Game Server" /B powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" > "%~dp0server.log" 2>&1

:WAIT_SERVER
echo.
echo [..] Ochykuyemo zapusk servera...
timeout /t 3 /nobreak >nul

set SERVER_UP=0
for /f "tokens=*" %%a in ('netstat -ano ^| findstr /r /c:":48512 .*LISTENING"') do set SERVER_UP=1
if %SERVER_UP%==0 (
  echo [!] Server ne zapustyvsya. Detali u faili server.log:
  if exist "%~dp0server.log" type "%~dp0server.log"
  echo.
  echo Natysny bud-yaku klavishu, shchob zakryty.
  pause >nul
  exit /b 1
)

echo [OK] Server pratsyuye. Vidkryvayemo hru...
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
echo Hra vidkryta za adresoyu http://127.0.0.1:48512
echo Tse vikno mozhna zgornuty. Zakryy yogo, koly zavershysh hru.
echo.
pause >nul