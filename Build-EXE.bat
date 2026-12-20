@echo off
title Build Generals 3D RTS (.exe)
cd /d "%~dp0"
set CSC_IDENTITY_AUTO_DISCOVERY=false
echo Installing Electron & building standalone Windows .exe (no Admin needed)...
call npm install
if errorlevel 1 (
  echo [ERROR] npm install failed!
  pause
  exit /b 1
)
call npm run build:exe
if errorlevel 1 (
  echo [ERROR] Build failed! See error details above.
  pause
  exit /b 1
)
echo.
echo [OK] Done! Your standalone .exe is ready in the "dist" folder!
echo   - Portable single file: dist\Generals 3D RTS 1.1.0.exe
echo   - Unpacked folder:      dist\win-unpacked\Generals 3D RTS.exe
explorer "%~dp0dist"
pause
