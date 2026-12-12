import crypto from 'crypto';
import type { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { isMongoConnected } from '../config/database.ts';
import { UserModel } from '../models/User.ts';

const TOKEN_SECRET =
  (process.env.SESSION_SECRET || '').trim() || crypto.randomBytes(32).toString('hex');

const TOKEN_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  location: string;
  preferredLanguage: string;
  createdAt: string;
}

export interface DevStoredUser extends AuthenticatedUser {
  passwordHash: string;
}

export interface AuthenticatedRequest extends Request {
  user?: AuthenticatedUser;
  authToken?: string;
}

// Fallback in-memory store used ONLY when MONGODB_URI is not configured
export const devUserStore = new Map<string, DevStoredUser>();
const revokedTokens = new Set<string>();

export async function hashPassword(plainPassword: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = await new Promise<Buffer>((resolve, reject) => {
    crypto.scrypt(plainPassword, salt, 64, (err, key) => {
      if (err) reject(err);
      else resolve(key);
    });
  });
  return `scrypt:${salt}:${derivedKey.toString('hex')}`;
}

export async function verifyPassword(
  plainPassword: string,
  storedHash: string
): Promise<boolean> {
  const parts = storedHash.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, hashHex] = parts;
  const expected = Buffer.from(hashHex, 'hex');
  const actual = await new Promise<Buffer>((resolve, reject) => {
    crypto.scrypt(plainPassword, salt, 64, (err, key) => {
      if (err) reject(err);
      else resolve(key);
    });
  });
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

interface TokenPayload {
  sub: string;
  email: string;
  exp: number;
  jti: string;
}

export function createSessionToken(user: AuthenticatedUser): string {
  const payload: TokenPayload = {
    sub: user.id,
    email: user.email,
    exp: Date.now() + TOKEN_TTL_MS,
    jti: crypto.randomBytes(12).toString('hex'),
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

export function verifySessionToken(token: string): TokenPayload | null {
  if (!token || revokedTokens.has(token)) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, signature] = parts;
  const expectedSig = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(encodedPayload)
    .digest('base64url');

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as TokenPayload;
    if (!parsed.exp || parsed.exp < Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function revokeSessionToken(token: string): void {
  if (token) {
    revokedTokens.add(token);
  }
}

export async function attachOptionalAuth(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const header = req.headers.authorization;
    if (header && header.startsWith('Bearer ')) {
      const token = header.slice(7).trim();
      const payload = verifySessionToken(token);
      if (payload) {
        if (isMongoConnected() && mongoose.Types.ObjectId.isValid(payload.sub)) {
          const dbUser = await UserModel.findById(payload.sub).lean();
          if (dbUser && dbUser.email === payload.email.toLowerCase()) {
            req.user = {
              id: String(dbUser._id),
              name: dbUser.name,
              email: dbUser.email,
              location: dbUser.location,
              preferredLanguage: dbUser.preferredLanguage,
              createdAt: dbUser.createdAt
                ? new Date(dbUser.createdAt).toISOString()
                : new Date().toISOString(),
            };
            req.authToken = token;
          }
        } else {
          const user = devUserStore.get(payload.email.toLowerCase());
          if (user && user.id === payload.sub) {
            req.user = {
              id: user.id,
              name: user.name,
              email: user.email,
              location: user.location,
              preferredLanguage: user.preferredLanguage,
              createdAt: user.createdAt,
            };
            req.authToken = token;
          }
        }
      }
    }
    next();
  } catch (err) {
    next(err);
  }
}

export function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  void attachOptionalAuth(req, res, (err?: unknown) => {
    if (err) {
      next(err);
      return;
    }
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'Authentication required. Please log in to continue.',
      });
      return;
    }
    next();
  });
}
