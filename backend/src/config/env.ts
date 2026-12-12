import 'dotenv/config';

export interface AppConfig {
  port: number;
  nodeEnv: string;
  geminiApiKey: string;
  mongodbUri: string;
  corsOrigins: string[];
  appUrl: string;
}

function parseCorsOrigins(raw?: string): string[] {
  if (!raw || !raw.trim()) return [];
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

export const envConfig: AppConfig = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  geminiApiKey: (process.env.GEMINI_API_KEY || '').trim(),
  mongodbUri: (process.env.MONGODB_URI || '').trim(),
  corsOrigins: parseCorsOrigins(process.env.CORS_ORIGIN),
  appUrl: (process.env.APP_URL || '').trim(),
};

export function isGeminiConfigured(): boolean {
  const key = (process.env.GEMINI_API_KEY || '').trim();
  return Boolean(key && key !== 'MY_GEMINI_API_KEY');
}
