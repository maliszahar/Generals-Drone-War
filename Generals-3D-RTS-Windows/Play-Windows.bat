@echo off
setlocal EnableExtensions
title Generals 3D RTS - Steppe Frontier
cd /d "%~dp0"

echo ============================================================
echo   Generals 3D RTS (Steppe Frontier)
echo ============================================================
echo.

REM ---- Prefer the standalone desktop app (Electron): a real window, NOT a browser tab. ----
if exist "%~dp0node_modules\electron" (
  echo [OK] Desktop app (Electron) found. Launching the game window...
  call npm start
  goto :END
)

echo [..] Desktop app is not installed yet.
echo [..] Installing it now (one-time download - can take a few minutes)...
call npm install --no-audit --no-fund
if exist "%~dp0node_modules\electron" (
  echo [OK] Installed. Launching the game window...
  call npm start
  goto :END
)

echo [!] Could not install the desktop app (no internet?). Falling back to the browser version.
echo.

REM ---- Fallback: browser server mode ----
set "PORT=48512"
set "LANPORT=8080"
set "LOG=%~dp0server.log"
if exist "%LOG%" del /q "%LOG%" >nul 2>&1

echo [..] Closing any old processes on ports %PORT% and %LANPORT%...
for /f "tokens=5" %%p in ('netstat -ano 2^>nul ^| findstr /r /c:":%PORT% .*LISTENING"') do taskkill /PID %%p /F >nul 2>&1
for /f "tokens=5" %%p in ('netstat -ano 2^>nul ^| findstr /r /c:":%LANPORT% .*LISTENING"') do taskkill /PID %%p /F >nul 2>&1
timeout /t 1 >nul 2>&1

node -v >nul 2>nul
if %errorlevel%==0 (
  echo [OK] Node.js found:
  node -v
  echo [..] Starting game server on port %PORT%...
  start "Generals Game Server" /B node "%~dp0server.mjs" > "%LOG%" 2>&1
  if exist "%~dp0LAN-Lobby\server.mjs" (
    echo [..] Starting bots/lobby server on port %LANPORT%...
    start "Generals LAN Lobby" /B node "%~dp0LAN-Lobby\server.mjs" > "%~dp0lan-lobby.log" 2>&1
  )
  goto :WAIT
)

echo [!] Node.js not found - using built-in PowerShell server for the game only.
echo [..] Starting PowerShell server on port %PORT%...
start "Generals Game Server" /B powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" > "%LOG%" 2>&1
echo [!] NOTE: "Battle vs bots" / LAN need Node.js. Install Node.js 20+ from https://nodejs.org

:WAIT
echo [..] Waiting for game server (up to 20 seconds)...
set READY=0
for /L %%i in (1,1,20) do (
  netstat -ano 2>nul | findstr /r /c:":%PORT% .*LISTENING" >nul
  if not errorlevel 1 (set READY=1) else (timeout /t 1 >nul 2>&1)
)

echo [..] Verifying server response...
set HTTPOK=0
powershell -NoProfile -Command "$c=try{(Invoke-WebRequest -Uri 'http://127.0.0.1:%PORT%/' -UseBasicParsing -TimeoutSec 3).StatusCode}catch{0}; if($c -eq 200){'OK'}" 2>nul | findstr /c:"OK" >nul
if not errorlevel 1 set HTTPOK=1

if %READY%==1 if %HTTPOK%==1 goto :OPEN

echo [!] Server did not start. Opening the game directly (file://) instead.
set "GF=%~dp0app/index.html"
set "GF=%GF:\=/%"
start "" "file:///%GF%"
echo.
echo Opened fallback: app/index.html
echo (Battle vs bots needs the lobby server - install Node.js for it)
goto :END

:OPEN
echo [OK] Server is running. Opening game...
start "" "http://127.0.0.1:%PORT%/"

:END
echo.
echo (Close the game window to exit.)
echo.
pause >nul
exit /b 0
