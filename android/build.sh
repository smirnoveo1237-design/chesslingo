#!/usr/bin/env bash
# Build ChessLingo APK without Gradle: aapt2 + javac + d8 + apksigner.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ANDROID="$ROOT/android"
SDK="/tmp/cl/sdk"
BT="$SDK/build-tools/34.0.0"
ANDROID_JAR="$SDK/platforms/android-34/android.jar"
JDK="$(ls -d /tmp/cl/jdk-17* | head -1)"
export JAVA_HOME="$JDK"
export PATH="$JDK/bin:$BT:$PATH"

OUT="$ROOT/build"
rm -rf "$OUT"
mkdir -p "$OUT/classes" "$OUT/dex" "$OUT/assets/assets/icons" "$OUT/assets/assets/themes" "$OUT/assets/assets/scenes" "$OUT/assets/assets/art" "$OUT/assets/assets/engine"

# Assets
cp "$ROOT/index.html" "$OUT/assets/assets/index.html"
cp "$ROOT/chess.js" "$OUT/assets/assets/chess.js"
cp "$ROOT/course-data.js" "$OUT/assets/assets/course-data.js"
cp "$ROOT/curriculum.js" "$OUT/assets/assets/curriculum.js"
cp "$ROOT/curriculum-more.js" "$OUT/assets/assets/curriculum-more.js"
cp "$ROOT/curriculum-more2.js" "$OUT/assets/assets/curriculum-more2.js"
cp "$ROOT/curriculum-more3.js" "$OUT/assets/assets/curriculum-more3.js"
cp "$ROOT/curriculum-more4.js" "$OUT/assets/assets/curriculum-more4.js"
cp "$ROOT/curriculum-more5.js" "$OUT/assets/assets/curriculum-more5.js"
cp "$ROOT/curriculum-more6.js" "$OUT/assets/assets/curriculum-more6.js"
cp "$ROOT/chess-app.js" "$OUT/assets/assets/chess-app.js"
cp "$ROOT/puzzles.js" "$OUT/assets/assets/puzzles.js"
cp "$ROOT/engine/"* "$OUT/assets/assets/engine/"
cp "$ROOT/art/"*.svg "$OUT/assets/assets/art/"
cp "$ROOT/scenes/"*.jpg "$OUT/assets/assets/scenes/"
cp "$ANDROID/shim.js" "$OUT/assets/assets/shim.js"
# Launcher icon
mkdir -p "$ANDROID/res/mipmap"
cp "$ANDROID/ic_launcher.png" "$ANDROID/res/mipmap/ic_launcher.png"
cp "$ROOT/icons/newyear-icon.svg" "$ROOT/icons/halloween-icon.svg" "$OUT/assets/assets/icons/"
cp "$ROOT/themes/newyear-banner.svg" "$ROOT/themes/halloween-banner.svg" "$OUT/assets/assets/themes/"

# Resources + manifest
"$BT/aapt2" compile --dir "$ANDROID/res" -o "$OUT/res.zip"
"$BT/aapt2" link \
  -o "$OUT/base.apk" \
  --manifest "$ANDROID/AndroidManifest.xml" \
  -I "$ANDROID_JAR" \
  -R "$OUT/res.zip" \
  --min-sdk-version 24 \
  --target-sdk-version 34

# Java -> class
javac -source 8 -target 8 -nowarn -bootclasspath "$ANDROID_JAR" -classpath "$BT/core-lambda-stubs.jar" \
  -d "$OUT/classes" \
  "$ANDROID/java/com/chesslingo/app/MainActivity.java"

# class -> dex
"$BT/d8" --release --lib "$ANDROID_JAR" --min-api 24 \
  --output "$OUT/dex" $(find "$OUT/classes" -name '*.class')

# Package
cp "$OUT/base.apk" "$OUT/unsigned.apk"
(cd "$OUT/dex" && zip -q "$OUT/unsigned.apk" classes.dex)
(cd "$OUT/assets" && zip -q -r "$OUT/unsigned.apk" assets)

"$BT/zipalign" -f 4 "$OUT/unsigned.apk" "$OUT/aligned.apk"

# Debug keystore
KEYSTORE="$OUT/debug.keystore"
keytool -genkeypair -keystore "$KEYSTORE" -alias androiddebugkey \
  -storepass android -keypass android -keyalg RSA -keysize 2048 -validity 10000 \
  -dname "CN=Android Debug,O=Android,C=US" >/dev/null 2>&1

"$BT/apksigner" sign --ks "$KEYSTORE" --ks-pass pass:android --key-pass pass:android \
  --ks-key-alias androiddebugkey --min-sdk-version 24 \
  --out "$ROOT/ChessLingo.apk" "$OUT/aligned.apk"

"$BT/apksigner" verify --verbose "$ROOT/ChessLingo.apk" | head -5
ls -la "$ROOT/ChessLingo.apk"
