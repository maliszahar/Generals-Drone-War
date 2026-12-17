@echo off
chcp 65001 >nul
setlocal EnableExtensions
title Створення ярлика Generals 3D RTS
cd /d "%~dp0"

echo ============================================
echo   Створення ярлика Generals 3D RTS
echo ============================================
echo.

set "TARGET=%~dp0Play-Windows.bat"
if not exist "%TARGET%" (
  echo [!] Не знайдено Play-Windows.bat у цій папці.
  echo     Запустіть Stvoryty-Yarlyk.bat саме з папки гри.
  goto :END
)

set "DESKTOP=%PUBLIC%\Desktop"
if not exist "%DESKTOP%" set "DESKTOP=%USERPROFILE%\Desktop"
set "LINK=%DESKTOP%\Generals 3D RTS.lnk"

powershell -NoProfile -ExecutionPolicy Bypass -Command "$w=New-Object -ComObject WScript.Shell; $s=$w.CreateShortcut('%LINK%'); $s.TargetPath='%TARGET%'; $s.WorkingDirectory='%~dp0'; $s.Description='Generals 3D RTS (Steppe Frontier)'; if (Test-Path '%~dp0app\assets\icon.ico') { $s.IconLocation='%~dp0app\assets\icon.ico' }; $s.Save();"

if exist "%LINK%" (
  echo [OK] Ярлик створено: %LINK%
) else (
  echo [!] Не вдалося створити ярлик автоматично.
  echo     Правою кнопкою миші натисни на Play-Windows.bat →
  echo     «Надіслати» → «Робочий стіл (створити ярлик)».
)

:END
echo.
echo Натисни будь-яку клавішу, щоб закрити.
pause >nul