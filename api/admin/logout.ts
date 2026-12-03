import type { IncomingMessage, ServerResponse } from 'node:http';
import { extractBearerToken, revokeToken } from '../_lib/auth.ts';

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(data: unknown): void;
}

export default function handler(req: IncomingMessage, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const token = extractBearerToken(req.headers.authorization);
  if (token) {
    revokeToken(token);
  }

  res.status(200).json({ ok: true });
}
