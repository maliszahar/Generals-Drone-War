@echo off
chcp 65001 >nul
setlocal EnableExtensions
title Generals 3D RTS - Steppe Frontier
cd /d "%~dp0"

set "PORT=48512"
set "LANPORT=8080"
set "LOG=%~dp0server.log"
if exist "%LOG%" del /q "%LOG%" >nul 2>&1

echo ============================================================
echo   Generals 3D RTS (Steppe Frontier)
echo ============================================================
echo.

echo [..] Zakryvayemo stari protsesy na portakh %PORT% ta %LANPORT%...
for /f "tokens=5" %%p in ('netstat -ano 2^>nul ^| findstr /r /c:":%PORT% .*LISTENING"') do taskkill /PID %%p /F >nul 2>&1
for /f "tokens=5" %%p in ('netstat -ano 2^>nul ^| findstr /r /c:":%LANPORT% .*LISTENING"') do taskkill /PID %%p /F >nul 2>&1
timeout /t 1 >nul 2>&1

node -v >nul 2>nul
if %errorlevel%==0 (
  echo [OK] Node.js:
  node -v
  echo [..] Zapusk servera hry (port %PORT%)...
  start "Generals Game Server" /B cmd /c "node \"%~dp0server.mjs\" > \"%LOG%\" 2>&1"
) else (
  echo [!] Node.js ne znaydeno - vykarystovuyemo PowerShell-server.
  start "Generals Game Server" /B cmd /c "powershell -NoProfile -ExecutionPolicy Bypass -File \"%~dp0server.ps1\" > \"%LOG%\" 2>&1"
)
if exist "%~dp0LAN-Lobby\server.mjs" (
  echo [..] Zapusk LAN-lobi (port %LANPORT%)...
  start "Generals LAN Lobby" /B cmd /c "node \"%~dp0LAN-Lobby\server.mjs\" > \"%~dp0lan-lobby.log\" 2>&1"
)

echo [..] Ochykuyemo server (do 20 s)...
set READY=0
for /L %%i in (1,1,20) do (
  netstat -ano 2>nul | findstr /r /c:":%PORT% .*LISTENING" >nul
  if not errorlevel 1 (set READY=1) else (timeout /t 1 >nul 2>&1)
)

echo [..] Pereviryayemo vidpovid' servera...
set HTTPOK=0
powershell -NoProfile -Command "$c=try{(Invoke-WebRequest -Uri 'http://127.0.0.1:%PORT%/' -UseBasicParsing -TimeoutSec 3).StatusCode}catch{0}; if($c -eq 200){'OK'}" 2>nul | findstr /c:"OK" >nul
if not errorlevel 1 set HTTPOK=1

if %READY%==1 if %HTTPOK%==1 goto :OPEN

echo [!] Server ne zapustyvsya. Vidkryvayemo hru cherez fayl app/index.html.
set "GF=%~dp0app/index.html"
set "GF=%GF:\=/%"
start "" "file:///%GF%"
echo.
echo Vidkryto rezervnyy rezhym: file:// app/index.html
goto :DONE

:OPEN
echo [OK] Server pratsyuye. Vidkryvayemo hru...
start "" "http://127.0.0.1:%PORT%/"
:DONE
echo.
echo Ne zakryvay tse vikno pid chas hry (vin trymaye server).
echo.
pause >nul
exit /b 0
