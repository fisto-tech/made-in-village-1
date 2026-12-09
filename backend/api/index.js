import dns from 'dns';
dns.setDefaultResultOrder('ipv4first');

import { app } from '../src/app.js';
import { initDb } from '../src/config/initDb.js';

let dbReady = null;

export default async function handler(req, res) {
  if (!dbReady) {
    dbReady = initDb().catch((err) => {
      dbReady = null;
      throw err;
    });
  }
  await dbReady;
  return app(req, res);
}

