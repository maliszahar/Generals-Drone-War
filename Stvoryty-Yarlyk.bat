@echo off
setlocal
cd /d "%~dp0"
set "DEST=%PUBLIC%\Desktop\Generals 3D RTS.lnk"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s=(New-Object -ComObject WScript.Shell).CreateShortcut('%DEST%'); $s.TargetPath='%~dp0Play-Windows.bat'; $s.WorkingDirectory='%~dp0'; $s.IconLocation='%~dp0app\assets\icon.ico'; $s.Save()"
if exist "%DEST%" (echo Shortcut created: %DEST%) else (echo Failed to create shortcut.)
pause
