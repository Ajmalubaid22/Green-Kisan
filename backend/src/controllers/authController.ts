import crypto from 'crypto';
import type { Response } from 'express';
import { isMongoConnected } from '../config/database.ts';
import {
  createSessionToken,
  devUserStore,
  hashPassword,
  revokeSessionToken,
  verifyPassword,
  type AuthenticatedRequest,
  type AuthenticatedUser,
} from '../middleware/auth.ts';
import { UserModel } from '../models/User.ts';
import {
  containsMongoOperatorKeys,
  isStrongEnoughPassword,
  isValidEmail,
  sanitizeString,
} from '../utils/validators.ts';

const FALLBACK_NOTICE =
  'MONGODB_URI is not set in Settings > Secrets yet. Running in temporary session mode until MongoDB Atlas is connected.';

export async function registerController(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    if (containsMongoOperatorKeys(req.body)) {
      res.status(400).json({ success: false, error: 'Invalid registration payload.' });
      return;
    }

    const name = sanitizeString(req.body?.name, 120);
    const email = sanitizeString(req.body?.email, 254).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const location = sanitizeString(req.body?.location, 160);
    const preferredLanguage = sanitizeString(req.body?.preferredLanguage, 60) || 'English';

    if (name.length < 2) {
      res.status(400).json({ success: false, error: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
      return;
    }
    const passwordCheck = isStrongEnoughPassword(password);
    if (!passwordCheck.valid) {
      res.status(400).json({ success: false, error: passwordCheck.reason });
      return;
    }
    if (location.length < 2) {
      res.status(400).json({ success: false, error: 'Please enter your village, district, or state location.' });
      return;
    }

    const passwordHash = await hashPassword(password);

    if (isMongoConnected()) {
      const existing = await UserModel.findOne({ email }).lean();
      if (existing) {
        res.status(409).json({
          success: false,
          error: 'An account with this email is already registered. Please log in instead.',
        });
        return;
      }

      const created = await UserModel.create({
        name,
        email,
        passwordHash,
        location,
        preferredLanguage,
      });

      const publicUser: AuthenticatedUser = {
        id: String(created._id),
        name: created.name,
        email: created.email,
        location: created.location,
        preferredLanguage: created.preferredLanguage,
        createdAt: created.createdAt.toISOString(),
      };

      const token = createSessionToken(publicUser);

      res.status(201).json({
        success: true,
        authMode: 'mongodb_atlas',
        databaseConnected: true,
        notice: 'Account saved securely in MongoDB Atlas.',
        token,
        user: publicUser,
      });
      return;
    }

    if (devUserStore.has(email)) {
      res.status(409).json({
        success: false,
        error: 'An account with this email is already registered in this session. Please log in instead.',
      });
      return;
    }

    const userId = `frm_${crypto.randomBytes(8).toString('hex')}`;
    const createdAt = new Date().toISOString();

    const storedUser = {
      id: userId,
      name,
      email,
      passwordHash,
      location,
      preferredLanguage,
      createdAt,
    };

    devUserStore.set(email, storedUser);

    const publicUser: AuthenticatedUser = {
      id: storedUser.id,
      name: storedUser.name,
      email: storedUser.email,
      location: storedUser.location,
      preferredLanguage: storedUser.preferredLanguage,
      createdAt: storedUser.createdAt,
    };

    const token = createSessionToken(publicUser);

    res.status(201).json({
      success: true,
      authMode: 'temporary_development_session',
      databaseConnected: false,
      notice: FALLBACK_NOTICE,
      token,
      user: publicUser,
    });
  } catch (error) {
    console.error('[GreenKisan Auth Register Error]', error instanceof Error ? error.message : error);
    res.status(500).json({
      success: false,
      error: 'Could not complete registration. Please try again.',
    });
  }
}

export async function loginController(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  try {
    if (containsMongoOperatorKeys(req.body)) {
      res.status(400).json({ success: false, error: 'Invalid login payload.' });
      return;
    }

    const email = sanitizeString(req.body?.email, 254).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!isValidEmail(email) || !password) {
      res.status(400).json({
        success: false,
        error: 'Please enter a valid email address and password.',
      });
      return;
    }

    if (isMongoConnected()) {
      const dbUser = await UserModel.findOne({ email }).select('+passwordHash');
      if (!dbUser || !dbUser.passwordHash) {
        res.status(401).json({
          success: false,
          error: 'Invalid email or password.',
        });
        return;
      }

      const valid = await verifyPassword(password, dbUser.passwordHash);
      if (!valid) {
        res.status(401).json({
          success: false,
          error: 'Invalid email or password.',
        });
        return;
      }

      const publicUser: AuthenticatedUser = {
        id: String(dbUser._id),
        name: dbUser.name,
        email: dbUser.email,
        location: dbUser.location,
        preferredLanguage: dbUser.preferredLanguage,
        createdAt: dbUser.createdAt.toISOString(),
      };

      const token = createSessionToken(publicUser);

      res.status(200).json({
        success: true,
        authMode: 'mongodb_atlas',
        databaseConnected: true,
        notice: 'Signed in with MongoDB Atlas.',
        token,
        user: publicUser,
      });
      return;
    }

    const storedUser = devUserStore.get(email);
    if (!storedUser) {
      res.status(401).json({
        success: false,
        error:
          'Invalid email or password. (Note: MONGODB_URI is not configured yet, so accounts must be registered during the current session.)',
      });
      return;
    }

    const valid = await verifyPassword(password, storedUser.passwordHash);
    if (!valid) {
      res.status(401).json({
        success: false,
        error: 'Invalid email or password.',
      });
      return;
    }

    const publicUser: AuthenticatedUser = {
      id: storedUser.id,
      name: storedUser.name,
      email: storedUser.email,
      location: storedUser.location,
      preferredLanguage: storedUser.preferredLanguage,
      createdAt: storedUser.createdAt,
    };

    const token = createSessionToken(publicUser);

    res.status(200).json({
      success: true,
      authMode: 'temporary_development_session',
      databaseConnected: false,
      notice: FALLBACK_NOTICE,
      token,
      user: publicUser,
    });
  } catch (error) {
    console.error('[GreenKisan Auth Login Error]', error instanceof Error ? error.message : error);
    res.status(500).json({
      success: false,
      error: 'Login failed due to a server error.',
    });
  }
}

export function logoutController(req: AuthenticatedRequest, res: Response): void {
  if (req.authToken) {
    revokeSessionToken(req.authToken);
  }
  res.status(200).json({
    success: true,
    message: 'You have been signed out cleanly.',
  });
}

export function meController(req: AuthenticatedRequest, res: Response): void {
  if (!req.user) {
    res.status(401).json({
      success: false,
      error: 'Not authenticated.',
    });
    return;
  }

  const connected = isMongoConnected();
  res.status(200).json({
    success: true,
    authMode: connected ? 'mongodb_atlas' : 'temporary_development_session',
    databaseConnected: connected,
    user: req.user,
  });
}

export function forgotPasswordController(
  req: AuthenticatedRequest,
  res: Response
): void {
  const email = sanitizeString(req.body?.email, 254).toLowerCase();
  if (!isValidEmail(email)) {
    res.status(400).json({
      success: false,
      error: 'Please enter a valid registered email address.',
    });
    return;
  }

  res.status(200).json({
    success: true,
    databaseConnected: isMongoConnected(),
    message:
      'If an account exists for that email, password reset instructions will be dispatched once an outbound email provider is configured.',
  });
}
