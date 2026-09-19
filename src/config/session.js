// Remembers the signed-up user on this device so the app reopens to their account

const KEY = 'nb_swap_user_id';

export function saveSession(userId) {
  try {
    localStorage.setItem(KEY, userId);
  } catch { /* storage unavailable: session lasts until the app closes */ }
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
}
