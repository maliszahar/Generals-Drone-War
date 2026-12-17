@echo off
setlocal EnableExtensions
title Generals 3D RTS - Desktop
cd /d "%~dp0"
echo ============================================================
echo   Generals 3D RTS - desktop launcher
echo ============================================================
echo.
where node >nul 2>&1
if errorlevel 1 goto :no_node
where npm >nul 2>&1
if errorlevel 1 goto :no_npm
if exist "%~dp0node_modules\electron\dist\electron.exe" goto :launch
if exist "%~dp0node_modules\electron\install.js" goto :install_electron

echo Installing the desktop app. This may take several minutes.
echo Please keep this window open.
call npm install --include=dev --no-audit --no-fund
if errorlevel 1 goto :install_error
if exist "%~dp0node_modules\electron\dist\electron.exe" goto :launch

:install_electron
echo Downloading Electron desktop runtime...
if not exist "%~dp0node_modules\electron\install.js" goto :install_error
node "%~dp0node_modules\electron\install.js"
if errorlevel 1 goto :install_error
if not exist "%~dp0node_modules\electron\dist\electron.exe" goto :install_error

:launch
echo Starting the desktop app...
call npm start
if errorlevel 1 goto :launch_error
echo Game closed.
goto :end

:no_node
echo ERROR: Node.js was not found. Install Node.js and try again.
goto :end
:no_npm
echo ERROR: npm was not found. Reinstall Node.js and try again.
goto :end
:install_error
echo ERROR: Desktop app installation failed. See the messages above.
goto :end
:launch_error
echo ERROR: Desktop app could not start. See the messages above.
:end
echo.
echo If the game did not open, take a photo of this window.
pause
