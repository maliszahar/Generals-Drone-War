@echo off
setlocal
cd /d "%~dp0"
echo ============================================================
echo   Generals 3D RTS - Launch Diagnostics
echo ============================================================
echo.
echo This checks whether the game server can run on this PC.
echo.
echo --- node -v ---
node -v
if errorlevel 1 (
  echo.
  echo [RESULT] Node.js is NOT installed on this PC.
  echo   The server (server.mjs) cannot run, BUT the game still
  echo   works by opening app/index.html directly in a browser.
  echo   Optional: install Node.js 20+ from https://nodejs.org
  echo.
  echo --- trying built-in PowerShell server (no Node needed) ---
  echo   (press Ctrl+C to stop it)
  echo.
  powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
) else (
  echo.
  echo --- running server.mjs in the foreground ---
  echo   (press Ctrl+C to stop it)
  echo.
  node "%~dp0server.mjs"
)
echo.
echo (exit code: %errorlevel%)
pause
