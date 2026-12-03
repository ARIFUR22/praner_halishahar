import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

// Use SESSION_SECRET from env if provided, otherwise generate a cryptographically random secret in memory
const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

interface SessionPayload {
  email: string;
  role: 'admin';
  jti: string;
  exp: number;
}

const revokedTokens = new Map<string, number>();

interface AttemptRecord {
  count: number;
  resetAt: number;
}
const loginAttempts = new Map<string, AttemptRecord>();

function constantTimeMatch(input: string, expected: string): boolean {
  const inputHash = crypto.createHash('sha256').update(input).digest();
  const expectedHash = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(inputHash, expectedHash);
}

function signToken(payload: SessionPayload): string {
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

function verifyToken(token: string): SessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) return null;

  const expectedSignature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');

  const sigBuf = Buffer.from(signature, 'utf8');
  const expectedBuf = Buffer.from(expectedSignature, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as SessionPayload;

    if (!payload || typeof payload.exp !== 'number' || payload.exp <= Date.now()) {
      return null;
    }

    const revokedExpiry = revokedTokens.get(payload.jti);
    if (revokedExpiry) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

function extractBearerToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || typeof authHeader !== 'string') return null;
  if (!authHeader.startsWith('Bearer ')) return null;
  return authHeader.slice(7).trim() || null;
}

const USER_EMAIL="admin@bf.com";
const USER_PASSWORD="1234";

function getConfiguredAdminCredentials(): { email: string; password: string } | null {
  const email = (process.USER_EMAIL).trim();
  const password=(process.USER_PASSWORD).trim():
  //const email = (process.env['USER_EMAIL'] || process.env.ADMIN_EMAIL || '').trim();
  //const password = process.env['USER_PASSWORD'] || process.env.ADMIN_PASSWORD || '';
  if (!email || !password) return null;
  return { email, password };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  // Admin Login: validates against server-side .env (USER.EMAIL & USER.PASSWORD)
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    const now = Date.now();
    const record = loginAttempts.get(clientIp);
    if (record && record.resetAt > now && record.count >= 15) {
      res.status(429).json({ error: 'Too many login attempts. Please wait 15 minutes and try again.' });
      return;
    }

    const credentials = getConfiguredAdminCredentials();
    if (!credentials) {
      res.status(503).json({
        error: 'Admin credentials (USER.EMAIL and USER.PASSWORD) are not configured on the server.',
      });
      return;
    }

    const { email, password } = req.body ?? {};
    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const emailMatches = constantTimeMatch(
      email.trim().toLowerCase(),
      credentials.email.toLowerCase()
    );
    const passwordMatches = constantTimeMatch(password, credentials.password);

    if (!emailMatches || !passwordMatches) {
      const nextCount = record && record.resetAt > now ? record.count + 1 : 1;
      const nextReset = record && record.resetAt > now ? record.resetAt : now + 15 * 60 * 1000;
      loginAttempts.set(clientIp, { count: nextCount, resetAt: nextReset });
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    loginAttempts.delete(clientIp);

    const payload: SessionPayload = {
      email: credentials.email,
      role: 'admin',
      jti: crypto.randomUUID(),
      exp: now + TOKEN_TTL_MS,
    };

    const token = signToken(payload);
    res.json({
      token,
      email: credentials.email,
      expiresAt: payload.exp,
    });
  });

  // Verify active Bearer token
  app.get('/api/admin/session', (req: Request, res: Response) => {
    const token = extractBearerToken(req);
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

  // Revoke active Bearer token
  app.post('/api/admin/logout', (req: Request, res: Response) => {
    const token = extractBearerToken(req);
    if (token) {
      const payload = verifyToken(token);
      if (payload) {
        revokedTokens.set(payload.jti, payload.exp);
      }
    }

    // Prune expired revocations
    const now = Date.now();
    for (const [jti, exp] of revokedTokens.entries()) {
      if (exp <= now) revokedTokens.delete(jti);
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
