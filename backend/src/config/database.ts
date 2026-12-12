import mongoose from 'mongoose';
import { CROPS_DATA } from '../data/agriculturalKnowledge.ts';
import { CropModel } from '../models/Crop.ts';
import { envConfig } from './env.ts';

let lastConnectionError: string | null = null;

export function isMongoConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

/**
 * Connects to MongoDB Atlas using process.env.MONGODB_URI.
 * Never logs raw credentials. Seeds the Crop collection once if empty.
 */
export async function connectToMongoDB(): Promise<boolean> {
  const uri = (process.env.MONGODB_URI || envConfig.mongodbUri || '').trim();
  if (!uri) {
    lastConnectionError = null;
    console.info(
      '[GreenKisan DB] MONGODB_URI is not set in environment secrets yet. Running in temporary session mode.'
    );
    return false;
  }

  if (mongoose.connection.readyState === 1) {
    return true;
  }

  try {
    // Reject obvious placeholder brackets like <password> with a clear, safe diagnostic
    if (/<[^>]+>/.test(uri)) {
      lastConnectionError =
        'MONGODB_URI contains angle brackets (<...>). Remove < and > around your password in Settings > Secrets.';
      console.warn(`[GreenKisan DB] ${lastConnectionError}`);
      return false;
    }

    await mongoose.connect(uri, {
      dbName: 'greenkisan',
      serverSelectionTimeoutMS: 8000,
    });

    lastConnectionError = null;
    console.info('[GreenKisan DB] Connected to MongoDB Atlas (database: greenkisan).');

    await seedCropsIfEmpty();
    return true;
  } catch (error) {
    lastConnectionError =
      error instanceof Error
        ? error.message
        : 'Unable to reach MongoDB Atlas. Check credentials and Network Access (0.0.0.0/0).';
    console.error('[GreenKisan DB] MongoDB Atlas connection failed:', lastConnectionError);
    return false;
  }
}

async function seedCropsIfEmpty(): Promise<void> {
  try {
    const existingCount = await CropModel.countDocuments();
    if (existingCount === 0) {
      await CropModel.insertMany(
        CROPS_DATA.map((crop) => ({
          cropName: crop.cropName,
          scientificName: crop.scientificName,
          season: crop.season,
          category: crop.category,
          soilRequirements: crop.soilRequirements,
          climateRequirements: crop.climateRequirements,
          waterRequirements: crop.waterRequirements,
          fertilizerInformation: crop.fertilizerInformation,
          commonDiseases: crop.commonDiseases,
          commonPests: crop.commonPests,
          cropMaintenance: crop.cropMaintenance,
          harvestingInformation: crop.harvestingInformation,
        })),
        { ordered: false }
      );
      console.info(`[GreenKisan DB] Seeded ${CROPS_DATA.length} default crops into MongoDB Atlas.`);
    }
  } catch (error) {
    console.warn(
      '[GreenKisan DB] Crop seed check skipped:',
      error instanceof Error ? error.message : error
    );
  }
}

export function getDatabaseHealth() {
  const connected = isMongoConnected();
  const configured = Boolean((process.env.MONGODB_URI || envConfig.mongodbUri || '').trim());

  let message = 'Connected to MongoDB Atlas.';
  if (!connected) {
    if (lastConnectionError) {
      message = `MongoDB Atlas connection error: ${lastConnectionError}`;
    } else if (!configured) {
      message = 'Set MONGODB_URI in Settings > Secrets to enable MongoDB Atlas persistence.';
    } else {
      message = 'MongoDB Atlas is currently disconnected.';
    }
  }

  return {
    connected,
    readyState: mongoose.connection.readyState,
    configured,
    mode: connected ? 'mongodb-atlas' : 'pending-mongodb-atlas',
    message,
  };
}
