import { existsSync } from 'node:fs';

// Load variables from .env into process.env (built into Node.js 20.12+).
// Imported first in main.ts and database.config.ts so values exist before any module reads them.
if (existsSync('.env')) {
  process.loadEnvFile('.env');
}
