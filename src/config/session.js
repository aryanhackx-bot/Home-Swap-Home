// Remembers the signed-up user and their session token on this device, so the app reopens to
// their account

const KEY = 'hsh_user_id';
const TOKEN_KEY = 'hsh_session_token';

export function saveSession(userId, token) {
  try {
    localStorage.setItem(KEY, userId);
  } catch { /* storage unavailable: session lasts until the app closes */ }
  saveToken(token);
}

let memoryToken = null;

export function saveToken(token) {
  memoryToken = token || null;
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch { /* keep the in-memory token */ }
}

export function loadToken() {
  if (memoryToken) return memoryToken;
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function loadSession() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(KEY);
  } catch { /* ignore */ }
  saveToken(null);
}
