@echo off
setlocal EnableExtensions
title Generals LAN Lobby (port 8080)
cd /d "%~dp0"
echo ============================================================
echo   Generals 3D RTS - LAN / Bots Lobby Server
echo ============================================================
echo.
node -v >nul 2>nul
if not %errorlevel%==0 (
  echo [!] Node.js is not installed.
  echo     Install Node.js 20+ from https://nodejs.org and run this again.
  echo     (The game itself works without it - only "Battle vs bots" / LAN needs it.)
  pause
  exit /b 1
)
echo Starting lobby server on port 8080...
echo Keep this window open during the match.
echo.
node "%~dp0LAN-Lobby\server.mjs"
echo.
echo Lobby server stopped.
pause
