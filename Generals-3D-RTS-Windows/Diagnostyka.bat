@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================================
echo   Diagnostyka zapusku servera (peredniy rezhym)
echo ============================================================
echo.
echo Tse vikno zapustyt' server.mjs bez poserednykiv.
echo Yakshcho z'yavyt'sya pomylka - skopiyuy yiyi ta nadishly meni.
echo.
echo --- node -v ---
node -v
echo.
echo --- zapusk server.mjs ---
node server.mjs
echo.
echo (Kod zaverstennya: %errorlevel%)
echo.
echo Yakshcho pobachyte "EADDRINUSE" - port zaynyat starym protsesom.
echo Zakryyte tse vikno, zakinchte vsi protsesy node.exe u Dyspetcheri zavdan',
echo abo prosto zapustit' Play-Windows.bat (vin teper sam zakinchuye stari protsesy).
echo.
pause
