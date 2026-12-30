// Remembers the signed-up user (id + signed session token) on this device

const KEY = 'nb_swap_user_id';
const TOKEN_KEY = 'nb_swap_token';

export function saveSession(userId, token) {
  try {
    localStorage.setItem(KEY, userId);
    if (token) localStorage.setItem(TOKEN_KEY, token);
  } catch { /* storage unavailable: session lasts until the app closes */ }
  if (token) memoryToken = token;
}

// Short-lived token (e.g. from NoBroker SSO) used before the account is created
let memoryToken = null;
export function setPendingToken(token) {
  memoryToken = token;
}

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || memoryToken;
  } catch {
    return memoryToken;
  }
}

export function loadSession() {
  try {
    return localStorage.getItem(TOKEN_KEY) ? localStorage.getItem(KEY) : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  memoryToken = null;
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem(TOKEN_KEY);
  } catch { /* ignore */ }
}
