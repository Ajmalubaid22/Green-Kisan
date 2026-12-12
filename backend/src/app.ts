import cors from 'cors';
import express, { type Express } from 'express';
import { envConfig } from './config/env.ts';
import { errorHandler, notFoundApiHandler } from './middleware/errorHandler.ts';
import { apiRouter } from './routes/index.ts';

export function createBackendApp(): Express {
  const app = express();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  const allowedOrigins = new Set<string>([
    ...envConfig.corsOrigins,
    ...(envConfig.appUrl ? [envConfig.appUrl] : []),
  ]);

  app.use(
    cors({
      origin(origin, callback) {
        // Allow same-origin / server-to-server / curl requests without an Origin header
        if (!origin) {
          callback(null, true);
          return;
        }
        // In development or when no explicit CORS_ORIGIN allowlist is set, reflect same-host/preview origins safely
        if (allowedOrigins.size === 0 || allowedOrigins.has(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error('CORS_NOT_ALLOWED'));
      },
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      credentials: false,
    })
  );

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  app.use('/api', apiRouter);
  app.use('/api', notFoundApiHandler);
  app.use(errorHandler);

  return app;
}
