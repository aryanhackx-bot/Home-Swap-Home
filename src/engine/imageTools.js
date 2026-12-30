// Photo preparation and network error wording shared by onboarding and My Profile.

const MAX_SIDE = 1600;
const QUALITY = 0.82;

/**
 * Shrinks a phone photo before upload: longest side 1600 px, JPEG. A 6 to 12 MB camera photo becomes
 * a few hundred KB, so sign-up does not depend on a fast upload connection. If the browser cannot
 * decode the file (for example some HEIC files), the original is used unchanged.
 */
export async function shrinkImage(file) {
  if (!file || !file.type || !file.type.startsWith('image/')) return file;
  try {
    let bmp;
    try {
      bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
    } catch {
      bmp = await createImageBitmap(file);
    }
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * scale));
    const h = Math.max(1, Math.round(bmp.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(bmp, 0, 0, w, h);
    if (bmp.close) bmp.close();
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', QUALITY));
    if (blob && blob.size < file.size) {
      return new File([blob], (file.name || 'photo').replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' });
    }
  } catch {
    // Undecodable or unsupported: fall through to the original file
  }
  return file;
}

/**
 * Raw browser network errors ("Failed to fetch", "Load failed") mean nothing to a user
 */
export function friendlyError(e, fallback = 'Something went wrong. Try again.') {
  const msg = String((e && e.message) || '');
  if (e instanceof TypeError || /failed to fetch|load failed|networkerror|network request failed/i.test(msg)) {
    return 'Could not reach the server. Check your internet connection and tap Finish again.';
  }
  return msg || fallback;
}

/**
 * fetch with one automatic retry for dropped connections (not for server answers)
 */
export async function fetchWithRetry(url, init, tries = 2) {
  let lastError;
  for (let i = 0; i < tries; i++) {
    try {
      return await fetch(url, init);
    } catch (e) {
      lastError = e;
      await new Promise(r => setTimeout(r, 1200));
    }
  }
  throw lastError;
}
