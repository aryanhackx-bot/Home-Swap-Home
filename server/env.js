// Load .env before any other module reads process.env (imported first by server.js).
// In Docker, variables come from the container environment and no .env file is needed.
import path from 'path';

try {
  process.loadEnvFile(path.resolve('.env'));
} catch {
  // No .env file: rely on the real environment
}
