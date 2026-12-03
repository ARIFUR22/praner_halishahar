import crypto from 'node:crypto';

export const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

const DEFAULT_ADMIN_EMAILS = ['arif@gamil.com', 'arif@gmail.com'];
const DEFAULT_ADMIN_PASSWORD_SALT = '1451b5ae04512b6ccab81167da5bbe47';
const DEFAULT_ADMIN_PASSWORD_HASH =
  '4a3510f6bed1e5bcc47b8646ee372dc6c565a5557b3d9c61790085fdea87d98a161e44d8616f8bd2f314bb7307beae6b2ad966e2d14bcd1d98e88f4fc506ae2f';

const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

export interface SessionPayload {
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

function verifyScryptPassword(password: string, salt: string, expectedHashHex: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHashHex, 'hex');
  return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
}

export function verifyAdminCredentials(
  inputEmail: string,
  inputPassword: string
): { valid: boolean; email: string } {
  const normalizedInputEmail = inputEmail.trim().toLowerCase();
  const envEmail = (process.env.ADMIN_EMAIL || '').trim();
  const envPassword = process.env.ADMIN_PASSWORD || '';

  if (envEmail && envPassword) {
    const emailMatches = constantTimeMatch(normalizedInputEmail, envEmail.toLowerCase());
    const passwordMatches = constantTimeMatch(inputPassword, envPassword);
    return { valid: emailMatches && passwordMatches, email: envEmail };
  }

  let matchedEmail = '';
  for (const candidate of DEFAULT_ADMIN_EMAILS) {
    if (constantTimeMatch(normalizedInputEmail, candidate)) {
      matchedEmail = candidate;
    }
  }

  const passwordMatches = verifyScryptPassword(
    inputPassword,
    DEFAULT_ADMIN_PASSWORD_SALT,
    DEFAULT_ADMIN_PASSWORD_HASH
  );

  return {
    valid: Boolean(matchedEmail) && passwordMatches,
    email: matchedEmail || DEFAULT_ADMIN_EMAILS[0],
  };
}

export function isRateLimited(clientIp: string): boolean {
  const now = Date.now();
  const record = loginAttempts.get(clientIp);
  return Boolean(record && record.resetAt > now && record.count >= 15);
}

export function recordFailedAttempt(clientIp: string): void {
  const now = Date.now();
  const record = loginAttempts.get(clientIp);
  const nextCount = record && record.resetAt > now ? record.count + 1 : 1;
  const nextReset = record && record.resetAt > now ? record.resetAt : now + 15 * 60 * 1000;
  loginAttempts.set(clientIp, { count: nextCount, resetAt: nextReset });
}

export function clearFailedAttempts(clientIp: string): void {
  loginAttempts.delete(clientIp);
}

export function signToken(payload: SessionPayload): string {
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

export function verifyToken(token: string): SessionPayload | null {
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

    if (revokedTokens.get(payload.jti)) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export function revokeToken(token: string): void {
  const payload = verifyToken(token);
  if (payload) {
    revokedTokens.set(payload.jti, payload.exp);
  }
  const now = Date.now();
  for (const [jti, exp] of revokedTokens.entries()) {
    if (exp <= now) revokedTokens.delete(jti);
  }
}

export function extractBearerToken(authHeader: unknown): string | null {
  if (!authHeader || typeof authHeader !== 'string') return null;
  if (!authHeader.startsWith('Bearer ')) return null;
  return authHeader.slice(7).trim() || null;
}
