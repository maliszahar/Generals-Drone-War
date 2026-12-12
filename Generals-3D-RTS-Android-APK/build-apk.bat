@echo off
cd /d "%~dp0"
echo === Building Generals 3D RTS Android APK (Capacitor + Gradle) ===
call npm install
if not exist android (
  call npx cap add android
)
call npx cap sync android
cd android
call gradlew.bat assembleDebug
echo.
echo APK ready at: android\app\build\outputs\apk\debug\app-debug.apk
pause
