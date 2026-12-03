import type { IncomingMessage, ServerResponse } from 'node:http';
import { extractBearerToken, verifyToken } from '../_lib/auth.ts';

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(data: unknown): void;
}

export default function handler(req: IncomingMessage, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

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

  res.status(200).json({
    authenticated: true,
    email: payload.email,
    expiresAt: payload.exp,
  });
}
