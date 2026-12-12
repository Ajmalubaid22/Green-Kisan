import { createBackendApp } from './app.ts';
import { connectToMongoDB, isMongoConnected } from './config/database.ts';
import { envConfig, isGeminiConfigured } from './config/env.ts';

async function startStandaloneBackend() {
  await connectToMongoDB();

  const app = createBackendApp();

  app.listen(envConfig.port, '0.0.0.0', () => {
    console.info(`[GreenKisan Backend] API listening on http://0.0.0.0:${envConfig.port}`);
    console.info(
      `[GreenKisan Backend] Gemini API configured: ${isGeminiConfigured() ? 'yes' : 'no (set GEMINI_API_KEY)'}`
    );
    console.info(
      `[GreenKisan Backend] MongoDB Atlas: ${isMongoConnected() ? 'connected' : 'awaiting MONGODB_URI secret'}`
    );
  });
}

startStandaloneBackend().catch((error) => {
  console.error('[GreenKisan Backend] Fatal startup error:', error);
  process.exit(1);
});
