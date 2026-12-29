import crypto from 'node:crypto';
import http from 'node:http';
import { defineConfig, loadEnv } from 'vite';

const BACKEND = { host: '127.0.0.1', port: Number(process.env.API_PORT) || 3001 };
const MAX_BODY = 13 * 1024 * 1024;
const LOOPBACK = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1']);

// Forwards /api and /uploads to the backend and signs /api requests on the way, so the signing
// key stays on this machine and is never sent to the browser. Because it signs for whoever asks,
// it only serves this computer, and only pages from this same address.
function signingProxy(key) {
  const refuse = (res, status, error) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: false, error }));
  };

  const handler = (req, res, next) => {
    const isApi = req.url.startsWith('/api/');
    if (!isApi && !req.url.startsWith('/uploads/')) return next();
    if (!LOOPBACK.has(req.socket.remoteAddress)) return refuse(res, 403, 'The API is only available on this computer');
    const { origin, host } = req.headers;
    const crossSite = req.headers['sec-fetch-site'] === 'cross-site';
    if (crossSite || (origin && origin !== `http://${host}`)) return refuse(res, 403, 'Cross-site requests are not allowed');

    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size <= MAX_BODY) chunks.push(chunk);
    });
    req.on('end', () => {
      if (size > MAX_BODY) return refuse(res, 413, 'Request is too large');
      const body = Buffer.concat(chunks);
      const headers = { ...req.headers, host: `${BACKEND.host}:${BACKEND.port}` };
      delete headers.origin;
      delete headers['transfer-encoding'];
      if (body.length) headers['content-length'] = body.length;
      if (isApi && key) {
        const ts = Date.now();
        const nonce = crypto.randomBytes(16).toString('hex');
        const hash = crypto.createHash('sha256').update(body).digest('hex');
        headers['x-hsh-ts'] = ts;
        headers['x-hsh-nonce'] = nonce;
        headers['x-hsh-sig'] = crypto.createHmac('sha256', key).update(`${req.method}\n${req.url}\n${ts}\n${nonce}\n${hash}`).digest('hex');
      }
      const upstream = http.request({ ...BACKEND, method: req.method, path: req.url, headers }, (reply) => {
        // The background event log must not make the browser show an admin sign-in box
        if (req.url.startsWith('/api/events')) delete reply.headers['www-authenticate'];
        res.writeHead(reply.statusCode, reply.headers);
        reply.pipe(res);
      });
      upstream.on('error', () => (res.headersSent ? res.destroy() : refuse(res, 502, 'The backend is not running. Start it with: node server/server.js')));
      upstream.end(body);
    });
  };

  const install = (server) => {
    if (!key) server.config.logger.warn('APP_SIGNING_KEY is not set in .env: the backend will refuse every /api request.');
    server.middlewares.use(handler);
  };
  return { name: 'signing-proxy', configureServer: install, configurePreviewServer: install };
}

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [signingProxy(loadEnv(mode, process.cwd(), 'APP_').APP_SIGNING_KEY)],
  server: {
    host: true,
    port: 5173
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild'
  }
}));
