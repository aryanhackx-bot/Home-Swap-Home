// Client-Side Auth & Session Manager for NoBroker Swap

export class ClientAuthManager {
  static TOKEN_KEY = 'nb_swap_session_token';
  static USER_KEY = 'nb_swap_user_profile';

  static saveSession(token, user) {
    try {
      localStorage.setItem(this.TOKEN_KEY, token);
      localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    } catch (e) {
      console.warn('LocalStorage not accessible', e);
    }
  }

  static getSession() {
    try {
      const token = localStorage.getItem(this.TOKEN_KEY);
      const userStr = localStorage.getItem(this.USER_KEY);
      return {
        token,
        user: userStr ? JSON.parse(userStr) : null,
        isAuthenticated: !!token
      };
    } catch {
      return { token: null, user: null, isAuthenticated: false };
    }
  }

  static clearSession() {
    try {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.removeItem(this.USER_KEY);
    } catch {}
  }
}
