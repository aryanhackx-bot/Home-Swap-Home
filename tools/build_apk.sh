#!/bin/bash
set -e

WORKSPACE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$WORKSPACE_DIR"

echo "=========================================="
echo " Building Home-Swap-Home Android APK       "
echo "=========================================="

export JAVA_HOME="$WORKSPACE_DIR/tools/jre/usr/lib/jvm/java-17-openjdk-amd64"
export PATH="$JAVA_HOME/bin:$WORKSPACE_DIR/tools/android-tools/usr/bin:$PATH"
export LD_LIBRARY_PATH="$WORKSPACE_DIR/tools/lib"

ANDROID_JAR="$WORKSPACE_DIR/tools/android-tools/usr/lib/android-sdk/platforms/android-23/android.jar"
DX_JAR="$WORKSPACE_DIR/tools/android-tools/usr/lib/android-sdk/build-tools/debian/lib/dx.jar"
APKSIGNER_JAR="$WORKSPACE_DIR/tools/android-tools/usr/share/java/apksigner.jar"
KEYSTORE="$WORKSPACE_DIR/android/debug.keystore"

# 1. Compile web assets
echo -e "\n[1/7] Building high-performance frontend bundle..."
npm run build

echo -e "\n[2/7] Syncing web assets to android/assets..."
rm -rf android/assets/*
cp -r dist/* android/assets/

echo -e "\n[3/7] Generating Android R.java from resources..."
mkdir -p android/gen android/obj android/bin
aapt package -f -m -J android/gen -M android/AndroidManifest.xml -S android/res -I "$ANDROID_JAR"

echo -e "\n[4/7] Compiling Java native classes..."
# App secrets from .env: generated into a Java class that is never committed or bundled into the web assets
set -a; [ -f "$WORKSPACE_DIR/.env" ] && . "$WORKSPACE_DIR/.env"; set +a
if [ -z "${APP_SIGNING_KEY:-}" ]; then echo "APP_SIGNING_KEY missing in .env"; exit 1; fi
mkdir -p android/gen/in/homeswaphome/swap
cat > android/gen/in/homeswaphome/swap/Secrets.java <<JAVA
package in.homeswaphome.swap;
final class Secrets {
    static final String APP_SIGNING_KEY = "${APP_SIGNING_KEY}";
    static final String DEFAULT_BACKEND_URL = "${HSH_BACKEND_URL:-}";
    private Secrets() {}
}
JAVA
javac -source 8 -target 8 -d android/obj -cp "$ANDROID_JAR" android/gen/in/homeswaphome/swap/R.java android/gen/in/homeswaphome/swap/Secrets.java android/src/in/homeswaphome/swap/MainActivity.java

echo -e "\n[5/7] Translating JVM bytecode to Dalvik dex (dx)..."
java -jar "$DX_JAR" --dex --output=android/bin/classes.dex android/obj

echo -e "\n[6/7] Packaging resources & assets into APK..."
aapt package -f -M android/AndroidManifest.xml -S android/res -A android/assets -I "$ANDROID_JAR" -F android/bin/app-unsigned.apk
cd android/bin
jar uf app-unsigned.apk classes.dex
cd "$WORKSPACE_DIR"

echo -e "\n[7/7] 4-Byte ZipAligning and Cryptographic Signing (v1/v2/v3)..."
zipalign -v -p -f 4 android/bin/app-unsigned.apk android/bin/app-aligned.apk

if [ ! -f "$KEYSTORE" ]; then
  keytool -genkey -v -keystore "$KEYSTORE" -alias androiddebugkey -storepass android -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US"
fi

java -jar "$APKSIGNER_JAR" sign --ks "$KEYSTORE" --ks-pass pass:android --key-pass pass:android --out "$WORKSPACE_DIR/home-swap-home.apk" android/bin/app-aligned.apk

echo -e "\nVerifying cryptographic signature..."
java -jar "$APKSIGNER_JAR" verify --verbose "$WORKSPACE_DIR/home-swap-home.apk"

echo -e "\n=========================================="
echo " APK GENERATION COMPLETE: home-swap-home.apk"
echo " Size: $(du -h "$WORKSPACE_DIR/home-swap-home.apk" | cut -f1)"
echo " Install via: adb install -r home-swap-home.apk"
echo "=========================================="
