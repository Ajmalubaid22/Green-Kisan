import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createBackendApp } from './backend/src/app.ts';
import { connectToMongoDB, isMongoConnected } from './backend/src/config/database.ts';
import { envConfig, isGeminiConfigured } from './backend/src/config/env.ts';
import { errorHandler } from './backend/src/middleware/errorHandler.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  await connectToMongoDB();

  const app = createBackendApp();
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir, { index: false }));
      app.use((req, res, next) => {
        if (req.path.startsWith('/api')) {
          next();
          return;
        }
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.use(errorHandler);

  app.listen(envConfig.port, '0.0.0.0', () => {
    console.info(
      `[GreenKisan] Full-stack server running on http://0.0.0.0:${envConfig.port} (${isProd ? 'production' : 'development'})`
    );
    console.info(
      `[GreenKisan] Gemini AI Plant Doctor: ${isGeminiConfigured() ? 'ready' : 'awaiting GEMINI_API_KEY'}`
    );
    console.info(
      `[GreenKisan] Database: ${isMongoConnected() ? 'MongoDB Atlas connected' : 'awaiting MONGODB_URI secret'}`
    );
  });
}

startServer().catch((error) => {
  console.error('[GreenKisan] Fatal startup error:', error);
  process.exit(1);
});
