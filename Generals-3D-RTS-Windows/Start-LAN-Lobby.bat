@echo off
cd /d "%~dp0LAN-Lobby"
title Steppe Frontier - LAN lobby and battle relay
node -v >nul 2>nul
if errorlevel 1 (
  echo Node.js 20 or newer is required to run the experimental lobby.
  echo The normal offline game can still run without Node.js.
  pause
  exit /b 1
)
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
echo The firewall may ask to allow Node.js on your private network.
echo Keep this server window open during the whole LAN battle: the host game runs the simulation.
echo Keep this window open while using the lobby.
node server.mjs
pause
