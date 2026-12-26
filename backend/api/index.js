import dns from 'dns';
dns.setDefaultResultOrder('ipv4first');

import { app } from '../src/app.js';
import { initDb } from '../src/config/initDb.js';

let dbReady = null;

export default async function handler(req, res) {
  try {
    if (!process.env.DATABASE_URL) {
      return res.status(500).json({
        error: 'DATABASE_URL environment variable is not set on Vercel.',
      });
    }
    if (!dbReady) {
      dbReady = initDb().catch((err) => {
        dbReady = null;
        throw err;
      });
    }
    await dbReady;
    return app(req, res);
  } catch (err) {
    console.error('Vercel handler error:', err);
    return res.status(500).json({
      error: err?.message || 'Internal server error',
    });
  }
}

