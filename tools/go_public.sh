#!/usr/bin/env bash
# Puts Home-Swap-Home on the internet through a Cloudflare quick tunnel (outbound only: no router
# port is opened and the backend stays bound to this laptop).
#   1. starts the backend on 127.0.0.1:3001
#   2. opens the tunnel and reads its public https address
#   3. writes the address into .env (app backend URL and share links)
#   4. rebuilds the APK with that address and restarts the backend so links use it
# The address changes every time the tunnel restarts, so anything that printed the old one
# (the deck's QR code and link, an old APK) must be refreshed. Stop everything with: tools/go_public.sh stop
set -euo pipefail
cd "$(dirname "$0")/.."
LOG=${TMPDIR:-/tmp}/home-swap-home; mkdir -p "$LOG"
CF="${CLOUDFLARED:-$HOME/.local/bin/cloudflared}"

stop() { pkill -f "node server/server.js" 2>/dev/null || true; pkill -f "cloudflared tunnel" 2>/dev/null || true; }
if [ "${1:-}" = "stop" ]; then stop; echo "stopped"; exit 0; fi

[ -x "$CF" ] || { echo "cloudflared not found at $CF"; exit 1; }
stop; sleep 1
nohup node server/server.js > "$LOG/backend.log" 2>&1 &
nohup "$CF" tunnel --no-autoupdate --url http://127.0.0.1:3001 > "$LOG/tunnel.log" 2>&1 &
URL=""
for _ in $(seq 1 40); do
  URL=$(grep -o "https://[a-z0-9-]*\.trycloudflare\.com" "$LOG/tunnel.log" | head -1 || true)
  [ -n "$URL" ] && break; sleep 1
done
[ -n "$URL" ] || { echo "tunnel did not start; see $LOG/tunnel.log"; exit 1; }
sed -i "s|^HSH_BACKEND_URL=.*|HSH_BACKEND_URL=$URL|; s|^PUBLIC_BASE_URL=.*|PUBLIC_BASE_URL=$URL|" .env
bash tools/build_apk.sh > "$LOG/apk.log" 2>&1 || { echo "APK build failed; see $LOG/apk.log"; exit 1; }
pkill -f "node server/server.js" 2>/dev/null || true; sleep 1
nohup node server/server.js > "$LOG/backend.log" 2>&1 &
sleep 2
echo "Public address: $URL"
echo "Download page:  $URL/"
echo "Admin:          $URL/admin  (user: admin, password: ADMIN_TOKEN from .env)"
echo "If the deck shows an older address, rebuild it (its QR code and link come from the last run)."
