@echo off
chcp 65001 >nul
setlocal
:: Створює ярлик гри на Робочий стіл (Windows).
:: Назва файлу — латиницею, щоб не "їхала" при розпакуванні zip у Windows.
set "GAME_DIR=%~dp0"
set "TARGET=%GAME_DIR%Play-Windows.bat"
set "ICON=%GAME_DIR%app\assets\icon.ico"
set "SHORTCUT=%USERPROFILE%\Desktop\Генерали — Війна дронів.lnk"

if not exist "%TARGET%" (
  echo [!] Не знайдено Play-Windows.bat у теці гри.
  echo     Переконайся, що цей .bat лежить у теці Generals-3D-RTS-Windows.
  pause
  exit /b 1
)

powershell -NoProfile -Command "$ws=New-Object -ComObject WScript.Shell; $s=$ws.CreateShortcut('%SHORTCUT%'); $s.TargetPath='%TARGET%'; $s.WorkingDirectory='%GAME_DIR%'; if (Test-Path '%ICON%'){ $s.IconLocation='%ICON%,0' }; $s.Description='Generals 3D RTS — запуск гри'; $s.Save()"

if exist "%SHORTCUT%" (
  echo [OK] Ярлик створено: %SHORTCUT%
) else (
  echo [!] Не вдалося створити ярлик на Робочий стіл.
)
pause
