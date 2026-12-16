@echo off
cd /d "%~dp0LAN-Lobby"
title Steppe Frontier - LAN lobby and battle relay
node -v >nul 2>nul
if errorlevel 1 (
  echo Node.js 20 or newer is required to run the LAN server.
  echo Download the LTS version from https://nodejs.org/ ^(Next, Next, Finish^), then run this file again.
  echo The normal offline game can still run without Node.js.
  pause
  exit /b 1
)
for /f "delims=" %%v in ('node -v') do set NODEVER=%%v
echo Node.js found: %NODEVER%
echo If this is older than v20, install the LTS version from https://nodejs.org/
if not exist "node_modules\ws\package.json" (
  echo Installing the WebSocket dependency. Internet is required for this one-time step.
  call npm ci --omit=dev
  if errorlevel 1 (
    echo Installation failed. Please check Node.js, npm and internet connectivity.
    pause
    exit /b 1
  )
)
echo Find this computer's IPv4 address below and give it to players on your LAN:
ipconfig | findstr /i "IPv4"
echo.
echo Windows Firewall: if Windows did not ask to allow Node.js, open an elevated (Admin) PowerShell
echo and run the command printed below once. It allows TCP port 8080 on Private networks only.
echo.
echo   New-NetFirewallRule -DisplayName "Generals LAN 8080" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow -Profile Private
echo.
echo If Windows DOES show a firewall prompt, tick Private networks and click Allow access.
echo Keep this server window open during the whole LAN battle: the host game runs the simulation.
echo Do not close this window: the battle ends if the server stops.
echo.
echo Checking that port 8080 is free before start...
netstat -ano | findstr /r /c:":8080 .*LISTENING" >nul 2>nul
if not errorlevel 1 (
  echo WARNING: something is ALREADY listening on port 8080 ^(another server copy?^).
  echo Close the other server window first, or the server below may fail with EADDRINUSE.
  echo.
)
node server.mjs
if errorlevel 1 (
  echo.
  echo *** The LAN server FAILED to start. Read the error above. ***
  echo If it says EADDRINUSE: close the other server window, then run this file again.
  echo If it says EACCES: run Allow-LAN-Firewall.bat once, then run this file again.
  echo.
)
echo.
echo The LAN server has stopped. If you see EADDRINUSE, another copy of the server is already running.
echo If other PCs cannot connect: run the New-NetFirewallRule command from above in Admin PowerShell.
pause
