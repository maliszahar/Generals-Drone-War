#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
npm install
[ -d android ] || npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
echo "APK ready at: android/app/build/outputs/apk/debug/app-debug.apk"
