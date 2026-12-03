import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import {
  TOKEN_TTL_MS,
  clearFailedAttempts,
  extractBearerToken,
  isRateLimited,
  recordFailedAttempt,
  revokeToken,
  signToken,
  verifyAdminCredentials,
  verifyToken,
} from './api/_lib/auth.ts';
import type { SessionPayload } from './api/_lib/auth.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  app.post('/api/admin/login', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ error: 'Too many login attempts. Please wait 15 minutes and try again.' });
      return;
    }

    const { email, password } = req.body ?? {};
    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const authResult = verifyAdminCredentials(email, password);
    if (!authResult.valid) {
      recordFailedAttempt(clientIp);
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    clearFailedAttempts(clientIp);

    const payload: SessionPayload = {
      email: authResult.email,
      role: 'admin',
      jti: crypto.randomUUID(),
      exp: Date.now() + TOKEN_TTL_MS,
    };

    const token = signToken(payload);
    res.json({
      token,
      email: authResult.email,
      expiresAt: payload.exp,
    });
  });

  app.get('/api/admin/session', (req: Request, res: Response) => {
    const token = extractBearerToken(req.headers.authorization);
    if (!token) {
      res.status(401).json({ authenticated: false });
      return;
    }

    const payload = verifyToken(token);
    if (!payload) {
      res.status(401).json({ authenticated: false });
      return;
    }

    res.json({
      authenticated: true,
      email: payload.email,
      expiresAt: payload.exp,
    });
  });

  app.post('/api/admin/logout', (req: Request, res: Response) => {
    const token = extractBearerToken(req.headers.authorization);
    if (token) {
      revokeToken(token);
    }
    res.json({ ok: true });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
