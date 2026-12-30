// Map with a draggable pin and a radius circle.
// Uses Leaflet + OpenStreetMap tiles (no API key). This is the only file that knows the map
// provider, so moving to Google Maps later means reimplementing createPinMap here.

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const INDIA_CENTER = [22.5, 79];

const pinIcon = L.divIcon({
  className: 'swap-map-pin',
  html: `<svg width="34" height="44" viewBox="0 0 34 44" aria-hidden="true"><path d="M17 43s15-14.6 15-26A15 15 0 0 0 2 17c0 11.4 15 26 15 26z" fill="#fd3752" stroke="#ffffff" stroke-width="2.5"/><circle cx="17" cy="17" r="5.5" fill="#ffffff"/></svg>`,
  iconSize: [34, 44],
  iconAnchor: [17, 43]
});

/**
 * @param {HTMLElement} container
 * @param {object} opts { pin: {lat,lng}|null, radiusKm, onPinChange(lat,lng), onMapTap(lat,lng) }
 */
export function createPinMap(container, { pin = null, radiusKm = 5, onPinChange = () => {} } = {}) {
  const map = L.map(container, { zoomControl: false, attributionControl: true, tap: true });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; OpenStreetMap'
  }).addTo(map);
  L.control.zoom({ position: 'bottomright' }).addTo(map);

  let marker = null;
  let circle = null;
  let radiusM = radiusKm * 1000;

  const place = (lat, lng, { fly = true } = {}) => {
    if (!marker) {
      marker = L.marker([lat, lng], { icon: pinIcon, draggable: true, autoPan: true }).addTo(map);
      circle = L.circle([lat, lng], { radius: radiusM, color: '#fd3752', weight: 1.5, fillColor: '#fd3752', fillOpacity: 0.08 }).addTo(map);
      marker.on('drag', () => circle.setLatLng(marker.getLatLng()));
      marker.on('dragend', () => {
        const p = marker.getLatLng();
        onPinChange(p.lat, p.lng);
      });
    } else {
      marker.setLatLng([lat, lng]);
      circle.setLatLng([lat, lng]);
    }
    if (fly) map.fitBounds(circle.getBounds(), { padding: [16, 16], maxZoom: 15 });
  };

  if (pin) place(pin.lat, pin.lng, { fly: false });
  if (pin) map.fitBounds(L.latLng(pin.lat, pin.lng).toBounds(radiusM * 2.2));
  else map.setView(INDIA_CENTER, 4);

  // Tap the map to drop or move the pin
  map.on('click', (e) => {
    place(e.latlng.lat, e.latlng.lng, { fly: false });
    onPinChange(e.latlng.lat, e.latlng.lng);
  });

  return {
    setPin: (lat, lng) => place(lat, lng),
    setRadius: (km) => {
      radiusM = km * 1000;
      if (circle) {
        circle.setRadius(radiusM);
        map.fitBounds(circle.getBounds(), { padding: [16, 16], maxZoom: 15 });
      }
    },
    invalidate: () => map.invalidateSize(),
    destroy: () => map.remove()
  };
}
