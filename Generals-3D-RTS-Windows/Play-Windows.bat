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

echo [..] Zakryvayemo stari protsesy, shcho trymayut' nashi porty...
for /f "tokens=5" %%p in ('netstat -ano 2^>nul ^| findstr /r /c:":%PORT% .*LISTENING"') do (
  echo [..] Zakinchuyu staryy protses (PID %%p) na portu %PORT%...
  taskkill /PID %%p /F >nul 2>&1
)
for /f "tokens=5" %%p in ('netstat -ano 2^>nul ^| findstr /r /c:":%LANPORT% .*LISTENING"') do (
  echo [..] Zakinchuyu staryy protses (PID %%p) na portu %LANPORT%...
  taskkill /PID %%p /F >nul 2>&1
)
timeout /t 1 >nul 2>&1

node -v >nul 2>nul
if %errorlevel%==0 (
  echo [OK] Node.js:
  node -v
  echo [..] Zapusk servera hry (port %PORT%)...
  start "Generals Game Server" /B cmd /c "node \"%~dp0server.mjs\" > \"%LOG%\" 2>&1"
  if exist "%~dp0LAN-Lobby\server.mjs" (
    echo [..] Zapusk LAN-lobi dlya botiv (port %LANPORT%)...
    start "Generals LAN Lobby" /B cmd /c "node \"%~dp0LAN-Lobby\server.mjs\" > \"%~dp0lan-lobby.log\" 2>&1"
  )
  goto :WAIT
)

echo [!] Node.js ne znaydeno u PATH.
echo     Bazova hra zapustytsya cherez PowerShell-server.
echo     Dlya "BiY proty botiv" potriben Node.js 20+: https://nodejs.org
echo [..] Zapusk PowerShell-servera...
start "Generals Game Server" /B cmd /c "powershell -NoProfile -ExecutionPolicy Bypass -File \"%~dp0server.ps1\" > \"%LOG%\" 2>&1"

:WAIT
echo.
echo [..] Ochykuyemo server (port %PORT%)...
set READY=0
for /L %%i in (1,1,30) do (
  netstat -ano 2>nul | findstr /r /c:":%PORT% .*LISTENING" >nul
  if not errorlevel 1 (
    set READY=1
  ) else (
    timeout /t 1 >nul 2>&1
  )
)
if %READY%==1 goto :OPEN
goto :FAIL

:OPEN
echo [OK] Server pratsyuye. Vidkryvayemo hru...
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" --app=http://127.0.0.1:%PORT% --start-fullscreen
) else if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" --app=http://127.0.0.1:%PORT% --start-fullscreen
) else if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" --app=http://127.0.0.1:%PORT% --start-fullscreen
) else if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" --app=http://127.0.0.1:%PORT% --start-fullscreen
) else (
  start "" "http://127.0.0.1:%PORT%"
)
echo.
echo Hra: http://127.0.0.1:%PORT%  (ne zakryvay tse vikno pid chas hry)
echo.
pause >nul
exit /b 0

:FAIL
echo [!] Server ne zapustyvsya. Detali nyzhe y u server.log
if exist "%LOG%" type "%LOG%"
echo.
echo Zapysuyu diagnostyku u LAUNCH-DEBUG.txt...
(
  echo === Diagnostyka zapusku Generals 3D RTS ===
  echo Data: %date% %time%
  echo.
  echo --- node -v ---
  node -v 2>&1
  echo.
  echo --- netstat :%PORT% ---
  netstat -ano 2>nul | findstr /r /c:":%PORT%"
  echo.
  echo --- server.log ---
  if exist "%LOG%" type "%LOG%"
) > "%~dp0LAUNCH-DEBUG.txt"
echo Vidkryvayu LAUNCH-DEBUG.txt - skopiyuy yoho vmist i nadishly meni.
start "" notepad "%~dp0LAUNCH-DEBUG.txt"
pause >nul
exit /b 1
