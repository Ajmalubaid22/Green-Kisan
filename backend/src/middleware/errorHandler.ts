import type { NextFunction, Request, Response } from 'express';

export function notFoundApiHandler(req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    error: `API route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof Error) {
    if (err.message === 'CORS_NOT_ALLOWED') {
      res.status(403).json({
        success: false,
        error: 'Origin not allowed by CORS policy.',
      });
      return;
    }

    console.error('[GreenKisan API Error]', err.message);
    res.status(500).json({
      success: false,
      error: 'An unexpected server error occurred. Please try again.',
    });
    return;
  }

  res.status(500).json({
    success: false,
    error: 'An unexpected server error occurred.',
  });
}
