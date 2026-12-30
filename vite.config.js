import { defineConfig, loadEnv } from 'vite';
import crypto from 'crypto';

// Development only: signs API requests for the web app running on this laptop, so the locked-down
// backend accepts it. The dev server listens on 127.0.0.1 and this endpoint refuses anything that
// is not loopback, so nothing on the Wi-Fi can use it. Production builds (the APK) sign in Java.
function devRequestSigner(key) {
  return {
    name: 'hsh-dev-request-signer',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__hsh_sign', (req, res) => {
        const ip = req.socket.remoteAddress || '';
        if (!['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(ip) || req.method !== 'POST' || !key) {
          res.statusCode = 403;
          return res.end();
        }
        let raw = '';
        req.on('data', c => { raw += c; if (raw.length > 4096) req.destroy(); });
        req.on('end', () => {
          try {
            const { method, pathAndQuery, ts, nonce, bodyHash } = JSON.parse(raw);
            const sig = crypto.createHmac('sha256', key).update(`${String(method).toUpperCase()}\n${pathAndQuery}\n${ts}\n${nonce}\n${bodyHash}`).digest('hex');
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ sig }));
          } catch {
            res.statusCode = 400;
            res.end();
          }
        });
      });
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    base: './',
    plugins: [devRequestSigner(env.APP_SIGNING_KEY)],
    server: {
      host: '127.0.0.1',
      port: 5173,
      proxy: {
        '/api': { target: 'http://localhost:3001', changeOrigin: true },
        '/uploads': { target: 'http://localhost:3001', changeOrigin: true }
      }
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: false,
      minify: 'esbuild'
    }
  };
});
