// API Base URL Configuration
// Detects platform (Android WebView vs Browser) and returns the correct backend URL

export function getApiBase() {
  // 1. If running inside Android WebView with native bridge
  if (typeof window !== 'undefined' && window.HomeSwapHomeNative) {
    try {
      const url = window.HomeSwapHomeNative.getSuggestedBackendUrl();
      if (url) return url;
    } catch (e) {
      // fallback
    }
  }

  // 2. If running inside Android WebView loaded from file:///android_asset
  if (typeof window !== 'undefined' && window.location.protocol === 'file:') {
    return 'http://10.0.2.2:3001';
  }

  // 3. If running on dev server (Vite proxy forwards all /api calls directly to port 3001)
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    const port = window.location.port;

    if (host === 'localhost' || host === '127.0.0.1' || port === '5173') {
      return ''; // Relative path — Vite dev proxy routes seamlessly to :3001
    }

    if (host.match(/^192\.168\./) || host.match(/^10\./)) {
      return `http://${host}:3001`;
    }
  }

  // 4. Default fallback
  return 'http://localhost:3001';
}
