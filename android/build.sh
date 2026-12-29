#!/bin/bash
# Builds home-swap-home.apk. The signing key comes from .env and ends up inside the APK, so do not
# publish an APK built with a key you use elsewhere.
# Needs Node.js, a JDK (11 or newer) and the Android SDK (build-tools and one platform).
set -euo pipefail
cd "$(dirname "$0")/.."

SDK="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
TOOLS="$(ls -d "$SDK"/build-tools/* | sort -V | tail -1)"
PLATFORM="$(ls -d "$SDK"/platforms/android-* | sort -V | tail -1)/android.jar"

KEY="${APP_SIGNING_KEY:-$(sed -n 's/^APP_SIGNING_KEY=//p' .env 2>/dev/null | tail -1 | tr -d "\"'\r")}"
if ! [[ "$KEY" =~ ^[A-Za-z0-9+/=_.-]{32,}$ ]]; then
  echo "Set APP_SIGNING_KEY in .env first (openssl rand -hex 32), using the same value as the server." >&2
  exit 1
fi

npm run build

cd android
rm -rf assets obj gen bin
mkdir -p obj bin gen/in/homeswaphome/swap
cp -R ../dist assets
cat > gen/in/homeswaphome/swap/AppSigning.java <<JAVA
package in.homeswaphome.swap;

final class AppSigning {
    static final String KEY = "$KEY";
}
JAVA

"$TOOLS/aapt2" compile --dir res -o bin/res.zip
"$TOOLS/aapt2" link -I "$PLATFORM" --manifest AndroidManifest.xml -A assets --java gen -o bin/app-unsigned.apk bin/res.zip
javac -nowarn -source 8 -target 8 -bootclasspath "$PLATFORM" -d obj $(find src gen -name '*.java')
"$TOOLS/d8" --release --min-api 21 --lib "$PLATFORM" --output bin $(find obj -name '*.class')
(cd bin && zip -q -j app-unsigned.apk classes.dex)
"$TOOLS/zipalign" -f 4 bin/app-unsigned.apk bin/app-aligned.apk
"$TOOLS/apksigner" sign --ks debug.keystore --ks-pass pass:android --ks-key-alias androiddebugkey \
  --v4-signing-enabled false --out ../home-swap-home.apk bin/app-aligned.apk
echo "Built home-swap-home.apk"
