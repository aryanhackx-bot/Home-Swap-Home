// Client for the backend geocoding proxy and the device location

import { getApiBase } from '../config/apiBase.js';

export async function searchPlaces(query) {
  const res = await fetch(`${getApiBase()}/api/geo/search?q=${encodeURIComponent(query)}`);
  const data = await res.json();
  if (!res.ok || !data.success) throw new Error(data.error || 'Location search failed');
  return data.places;
}

export async function reversePlace(lat, lng) {
  const res = await fetch(`${getApiBase()}/api/geo/reverse?lat=${lat}&lng=${lng}`);
  const data = await res.json();
  if (!res.ok || !data.success) throw new Error(data.error || 'Location lookup failed');
  return data.place;
}

/**
 * Current device position. Rejects with a readable message.
 */
export function currentPosition() {
  // Android app: ask the native layer (reliable GPS/network fix, proper permission prompt)
  if (window.HomeSwapHomeNative && typeof window.HomeSwapHomeNative.requestLocation === 'function') {
    return new Promise((resolve, reject) => {
      const id = `loc${Date.now()}`;
      window.__hshLocationCallbacks = window.__hshLocationCallbacks || {};
      window.__hshLocationCallbacks[id] = (lat, lng, error) => {
        delete window.__hshLocationCallbacks[id];
        if (error) reject(new Error(error));
        else resolve({ lat, lng });
      };
      window.HomeSwapHomeNative.requestLocation(id);
    });
  }
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Location is not available on this device'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => reject(new Error(err.code === 1
        ? 'Location permission was denied. Allow it in settings, or type your locality.'
        : 'Could not get your location. Type your locality instead.')),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
    );
  });
}

/**
 * Structured requirements from free text via Gemini on the backend (rule-based fallback there)
 */
export async function extractWants(text, pending = '') {
  const res = await fetch(`${getApiBase()}/api/ai/extract-wants`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, pending, today: new Date().toISOString().slice(0, 10) })
  });
  const data = await res.json();
  if (!res.ok || !data.success) throw new Error(data.error || 'Could not understand that');
  return data.extracted;
}
