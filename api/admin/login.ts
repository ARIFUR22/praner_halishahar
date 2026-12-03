import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  TOKEN_TTL_MS,
  clearFailedAttempts,
  isRateLimited,
  recordFailedAttempt,
  signToken,
  verifyAdminCredentials,
} from '../_lib/auth.ts';
import type { SessionPayload } from '../_lib/auth.ts';

interface VercelRequest extends IncomingMessage {
  body?: Record<string, unknown>;
}

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(data: unknown): void;
}

async function readJsonBody(req: VercelRequest): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  if (chunks.length === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    (typeof forwarded === 'string' ? forwarded.split(',')[0]?.trim() : '') ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    res.status(429).json({ error: 'Too many login attempts. Please wait 15 minutes and try again.' });
    return;
  }

  const body = await readJsonBody(req);
  const { email, password } = body;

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
  res.status(200).json({
    token,
    email: authResult.email,
    expiresAt: payload.exp,
  });
}
