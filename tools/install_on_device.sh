#!/bin/bash
set -e

echo "=========================================="
echo " Home-Swap-Home - Android Device Installer "
echo "=========================================="

echo "Checking connected devices..."
adb devices -l

STATE=$(adb get-state 2>&1 || true)

if [ "$STATE" = "device" ]; then
  echo -e "\n✓ Device is authorized and ready!"
  echo "Installing home-swap-home.apk..."
  adb install -r home-swap-home.apk
  echo "Launching Home-Swap-Home app..."
  adb shell am start -n in.homeswaphome.swap/.MainActivity
  echo -e "\n🎉 Home-Swap-Home successfully installed and running on device!"
else
  echo -e "\n⚠️ Device state: $STATE"
  echo "Please check your phone screen and tap 'ALLOW' on the 'Allow USB debugging?' dialog."
  echo "Waiting up to 30 seconds for authorization..."
  
  for i in {1..30}; do
    sleep 1
    CURRENT_STATE=$(adb get-state 2>&1 || true)
    if [ "$CURRENT_STATE" = "device" ]; then
      echo -e "\n✓ Authorized detected!"
      echo "Installing home-swap-home.apk..."
      adb install -r home-swap-home.apk
      echo "Launching Home-Swap-Home app..."
      adb shell am start -n in.homeswaphome.swap/.MainActivity
      echo -e "\n🎉 Home-Swap-Home successfully installed and running on device!"
      exit 0
    fi
    echo -n "."
  done

  echo -e "\n❌ Timeout waiting for authorization."
  echo "Instructions to resolve:"
  echo "1. Unlock your phone."
  echo "2. Look for the prompt 'Allow USB debugging?' and check 'Always allow' then tap 'Allow'."
  echo "3. Run: ./tools/install_on_device.sh"
  exit 1
fi
