import crypto from 'crypto';
import type { NextFunction, Request, Response } from 'express';
import { isMongoConnected } from '../config/database.ts';
import { FeedbackModel } from '../models/Feedback.ts';
import {
  containsMongoOperatorKeys,
  isValidEmail,
  sanitizeString,
} from '../utils/validators.ts';

export async function submitFeedbackController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (containsMongoOperatorKeys(req.body)) {
      res.status(400).json({ success: false, error: 'Invalid feedback payload.' });
      return;
    }

    const rating = Number(req.body?.rating);
    const comments = sanitizeString(req.body?.comments, 1500);
    const farmerName = sanitizeString(req.body?.farmerName || '', 120);

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      res.status(400).json({
        success: false,
        error: 'Please select a valid rating between 1 and 5.',
      });
      return;
    }

    if (comments.length < 5) {
      res.status(400).json({
        success: false,
        error: 'Please share at least a brief comment (minimum 5 characters).',
      });
      return;
    }

    if (isMongoConnected()) {
      const created = await FeedbackModel.create({
        farmerName: farmerName || 'Farmer',
        rating,
        comments,
        date: new Date(),
      });

      res.status(201).json({
        success: true,
        databaseConnected: true,
        persistenceStatus: 'mongodb_atlas',
        message: 'Thank you! Your feedback has been saved to MongoDB Atlas.',
        data: {
          id: String(created._id),
          farmerName: created.farmerName,
          rating: created.rating,
          comments: created.comments,
          date: created.date.toISOString(),
        },
      });
      return;
    }

    res.status(201).json({
      success: true,
      databaseConnected: false,
      persistenceStatus: 'pending_mongodb_atlas',
      message:
        'Thank you for your feedback! Add MONGODB_URI in Settings > Secrets to persist feedback permanently in MongoDB Atlas.',
      data: {
        id: `fb_${crypto.randomBytes(6).toString('hex')}`,
        farmerName: farmerName || 'Farmer',
        rating,
        comments,
        date: new Date().toISOString(),
      },
    });
  } catch (err) {
    next(err);
  }
}

export function submitContactController(req: Request, res: Response): void {
  if (containsMongoOperatorKeys(req.body)) {
    res.status(400).json({ success: false, error: 'Invalid contact payload.' });
    return;
  }

  const name = sanitizeString(req.body?.name, 120);
  const email = sanitizeString(req.body?.email, 254).toLowerCase();
  const message = sanitizeString(req.body?.message, 1500);

  if (name.length < 2) {
    res.status(400).json({ success: false, error: 'Please provide your name.' });
    return;
  }
  if (!isValidEmail(email)) {
    res.status(400).json({ success: false, error: 'Please provide a valid email address.' });
    return;
  }
  if (message.length < 10) {
    res.status(400).json({
      success: false,
      error: 'Please enter a message of at least 10 characters.',
    });
    return;
  }

  res.status(201).json({
    success: true,
    databaseConnected: isMongoConnected(),
    message: 'Your inquiry has been received. Thank you for contacting GreenKisan.',
    referenceId: `msg_${crypto.randomBytes(6).toString('hex')}`,
  });
}
