// Dedicated Auth Encryption & Security Protocol for Home-Swap-Home
// Built with Node.js built-in crypto (PBKDF2, AES-256-GCM, HMAC-SHA256)

import crypto from 'crypto';

const SECRET_KEY = process.env.AUTH_SECRET_KEY || 'home-swap-home-master-cryptographic-salt-2026';
const AES_KEY = crypto.scryptSync(SECRET_KEY, 'home-swap-home-salt', 32); // 256-bit key for AES-GCM

export class AuthEncryptionProtocol {
  /**
   * 1. PBKDF2 Password Hashing with 16-byte random salt
   */
  static hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    const iterations = 100000;
    const keylen = 64;
    const digest = 'sha256';
    const hash = crypto.pbkdf2Sync(password, salt, iterations, keylen, digest).toString('hex');

    return {
      salt,
      hash,
      combined: `${salt}:${iterations}:${hash}`
    };
  }

  /**
   * 2. Verify Password against combined hash
   */
  static verifyPassword(password, combinedHash) {
    if (!combinedHash || !combinedHash.includes(':')) return false;
    const [salt, iterationsStr, originalHash] = combinedHash.split(':');
    const iterations = parseInt(iterationsStr, 10);
    const hash = crypto.pbkdf2Sync(password, salt, iterations, 64, 'sha256').toString('hex');
    
    // Constant-time comparison to prevent timing attacks
    return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(originalHash, 'hex'));
  }

  /**
   * 3. AES-256-GCM Encrypt Sensitive Documents (Tenancy Agreements & Iris Biometric Hashes)
   */
  static encryptDocument(plainData) {
    const iv = crypto.randomBytes(12); // 96-bit IV recommended for GCM
    const cipher = crypto.createCipheriv('aes-256-gcm', AES_KEY, iv);
    
    const stringData = typeof plainData === 'string' ? plainData : JSON.stringify(plainData);
    let encrypted = cipher.update(stringData, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const authTag = cipher.getAuthTag().toString('hex');

    return {
      iv: iv.toString('hex'),
      authTag,
      encryptedData: encrypted,
      envelope: `${iv.toString('hex')}:${authTag}:${encrypted}`
    };
  }

  /**
   * 4. AES-256-GCM Decrypt Sensitive Documents
   */
  static decryptDocument(envelope) {
    const [ivHex, authTagHex, encryptedHex] = envelope.split(':');
    const decipher = crypto.createDecipheriv('aes-256-gcm', AES_KEY, Buffer.from(ivHex, 'hex'));
    decipher.setAuthTag(Buffer.from(authTagHex, 'hex'));

    let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    try {
      return JSON.parse(decrypted);
    } catch {
      return decrypted;
    }
  }

  /**
   * 5. Generate Tamper-Proof HMAC Session Token (JWT-equivalent)
   */
  static generateSessionToken(userPayload) {
    const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'HSH-SWAP-AUTH' })).toString('base64url');
    const payloadData = {
      ...userPayload,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (30 * 86400), // 30 days
      nonce: crypto.randomBytes(8).toString('hex')
    };
    const payload = Buffer.from(JSON.stringify(payloadData)).toString('base64url');

    const signature = crypto
      .createHmac('sha256', SECRET_KEY)
      .update(`${header}.${payload}`)
      .digest('base64url');

    return `${header}.${payload}.${signature}`;
  }

  /**
   * 6. Verify and Decode Session Token
   */
  static verifySessionToken(token) {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;

      const [header, payload, signature] = parts;
      const expectedSignature = crypto
        .createHmac('sha256', SECRET_KEY)
        .update(`${header}.${payload}`)
        .digest('base64url');

      if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))) {
        return null; // Tampered
      }

      const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
      if (decoded.exp && decoded.exp < Math.floor(Date.now() / 1000)) {
        return null; // Expired
      }

      return decoded;
    } catch {
      return null;
    }
  }
}
