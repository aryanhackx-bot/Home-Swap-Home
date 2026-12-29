// Every backend call goes through apiFetch, which adds what the server requires:
//  - the signed-in user's session token
//  - the app signature. The signing key never enters this bundle: the Android app signs in its
//    Java layer, and in the browser the Vite server signs while forwarding (see vite.config.js).

import { getApiBase } from './apiBase.js';
import { loadToken } from './session.js';

// Admin routes use the browser's own admin sign-in, not the user's session
const ADMIN_ROUTE = /^\/api\/(admin|ml|events(\?|$))/;

function toBase64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}

export async function apiFetch(path, options = {}) {
  const headers = { ...options.headers };
  const token = loadToken();
  if (token && !ADMIN_ROUTE.test(path)) headers.Authorization = `Bearer ${token}`;

  const native = window.HomeSwapHomeNative;
  if (native && typeof native.signRequest === 'function') {
    const body = options.body == null ? new Uint8Array() : new Uint8Array(await new Response(options.body).arrayBuffer());
    const signature = native.signRequest(options.method || 'GET', path, toBase64(body));
    if (!signature) throw new Error('This app was built without a signing key. Rebuild it with android/build.sh.');
    const { ts, nonce, sig } = JSON.parse(signature);
    Object.assign(headers, { 'X-HSH-Ts': ts, 'X-HSH-Nonce': nonce, 'X-HSH-Sig': sig });
  }
  return fetch(`${getApiBase()}${path}`, { ...options, headers });
}
