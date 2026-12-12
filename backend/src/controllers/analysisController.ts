import crypto from 'crypto';
import type { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { isMongoConnected } from '../config/database.ts';
import { ImageAnalysisModel } from '../models/ImageAnalysis.ts';
import {
  analyzeDiseasePestWithGemini,
  GeminiConfigError,
  type CropAdvisoryResult,
} from '../services/geminiService.ts';
import {
  containsMongoOperatorKeys,
  isSafeIdentifier,
  sanitizeString,
} from '../utils/validators.ts';

export interface SessionAdvisoryRecord {
  id: string;
  cropName: string;
  diseaseName: string;
  pestName: string;
  growthStage: string;
  result: CropAdvisoryResult;
  analysisDate: string;
  persistedInDatabase: boolean;
}

// Fallback volatile session cache ONLY when MongoDB Atlas is not connected
const sessionAdvisories = new Map<string, SessionAdvisoryRecord>();

export async function analyzeDiseasePestController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (containsMongoOperatorKeys(req.body)) {
      res.status(400).json({ success: false, error: 'Invalid input payload.' });
      return;
    }

    const cropName = sanitizeString(req.body?.cropName, 80);
    const diseaseName = sanitizeString(req.body?.diseaseName, 140);
    const pestName = sanitizeString(req.body?.pestName, 140);
    const growthStage = sanitizeString(req.body?.growthStage, 80);
    const notes = sanitizeString(req.body?.notes, 500);

    if (!diseaseName && !pestName) {
      res.status(400).json({
        success: false,
        error: 'Please enter at least a disease name or a pest name to get fertilizer recommendations.',
      });
      return;
    }

    const advisory = await analyzeDiseasePestWithGemini({
      cropName: cropName || undefined,
      diseaseName: diseaseName || undefined,
      pestName: pestName || undefined,
      growthStage: growthStage || undefined,
      notes: notes || undefined,
    });

    const analysisDate = new Date().toISOString();

    if (isMongoConnected()) {
      const saved = await ImageAnalysisModel.create({
        cropName: advisory.cropName,
        diseaseName: advisory.diseaseName,
        pestName: advisory.pestName,
        growthStage,
        problemSummary: advisory.problemSummary,
        recommendedFertilizers: advisory.recommendedFertilizers,
        howToUseSteps: advisory.howToUseSteps,
        organicFertilizers: advisory.organicFertilizers,
        pestAndDiseaseManagement: advisory.pestAndDiseaseManagement,
        preventiveMeasures: advisory.preventiveMeasures,
        safetyPrecautions: advisory.safetyPrecautions,
        soilTestingRequired: advisory.soilTestingRequired,
        additionalNotes: advisory.additionalNotes,
        analysisDate: new Date(analysisDate),
      });

      res.status(200).json({
        success: true,
        id: String(saved._id),
        analysisDate: saved.analysisDate.toISOString(),
        data: advisory,
        databaseStatus: {
          connected: true,
          persisted: true,
          note: 'Saved to MongoDB Atlas advisory history.',
        },
      });
      return;
    }

    const recordId = `adv_${crypto.randomBytes(8).toString('hex')}`;
    sessionAdvisories.set(recordId, {
      id: recordId,
      cropName: advisory.cropName,
      diseaseName: advisory.diseaseName,
      pestName: advisory.pestName,
      growthStage,
      result: advisory,
      analysisDate,
      persistedInDatabase: false,
    });

    res.status(200).json({
      success: true,
      id: recordId,
      analysisDate,
      data: advisory,
      databaseStatus: {
        connected: false,
        persisted: false,
        note: 'Saved to your active session history. Configure MONGODB_URI in Settings > Secrets for permanent MongoDB Atlas storage.',
      },
    });
  } catch (error) {
    if (error instanceof GeminiConfigError) {
      res.status(error.statusCode).json({
        success: false,
        code: 'GEMINI_CONFIGURATION_ERROR',
        error: error.message,
      });
      return;
    }
    if (error instanceof Error) {
      res.status(502).json({
        success: false,
        error: error.message,
      });
      return;
    }
    next(error);
  }
}

export async function getAnalysisHistoryController(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (isMongoConnected()) {
      const docs = await ImageAnalysisModel.find()
        .sort({ analysisDate: -1 })
        .limit(50)
        .lean();

      const records: SessionAdvisoryRecord[] = docs.map((doc) => ({
        id: String(doc._id),
        cropName: doc.cropName,
        diseaseName: doc.diseaseName,
        pestName: doc.pestName,
        growthStage: doc.growthStage || '',
        analysisDate: doc.analysisDate
          ? new Date(doc.analysisDate).toISOString()
          : new Date().toISOString(),
        persistedInDatabase: true,
        result: {
          cropName: doc.cropName,
          diseaseName: doc.diseaseName,
          pestName: doc.pestName,
          problemSummary: doc.problemSummary,
          recommendedFertilizers: doc.recommendedFertilizers || [],
          howToUseSteps: doc.howToUseSteps || [],
          organicFertilizers: doc.organicFertilizers || [],
          pestAndDiseaseManagement: doc.pestAndDiseaseManagement || [],
          preventiveMeasures: doc.preventiveMeasures || [],
          safetyPrecautions: doc.safetyPrecautions || [],
          soilTestingRequired: Boolean(doc.soilTestingRequired),
          additionalNotes: doc.additionalNotes || '',
        },
      }));

      res.status(200).json({
        success: true,
        databaseConnected: true,
        persistenceStatus: 'mongodb_atlas',
        message: 'Loaded from MongoDB Atlas.',
        data: records,
      });
      return;
    }

    const records = Array.from(sessionAdvisories.values()).sort((a, b) =>
      b.analysisDate.localeCompare(a.analysisDate)
    );

    res.status(200).json({
      success: true,
      databaseConnected: false,
      persistenceStatus: 'pending_mongodb_atlas',
      message:
        'Showing advisory reports from this session. Add MONGODB_URI in Settings > Secrets for permanent MongoDB Atlas storage.',
      data: records,
    });
  } catch (err) {
    next(err);
  }
}

export async function getAnalysisByIdController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!rawId || !isSafeIdentifier(rawId)) {
      res.status(400).json({ success: false, error: 'Invalid advisory ID.' });
      return;
    }

    if (isMongoConnected()) {
      if (!mongoose.Types.ObjectId.isValid(rawId)) {
        res.status(404).json({ success: false, error: 'Advisory record not found.' });
        return;
      }

      const doc = await ImageAnalysisModel.findById(new mongoose.Types.ObjectId(rawId)).lean();

      if (!doc) {
        res.status(404).json({ success: false, error: 'Advisory record not found.' });
        return;
      }

      res.status(200).json({
        success: true,
        databaseConnected: true,
        data: {
          id: String(doc._id),
          cropName: doc.cropName,
          diseaseName: doc.diseaseName,
          pestName: doc.pestName,
          growthStage: doc.growthStage || '',
          analysisDate: new Date(doc.analysisDate).toISOString(),
          persistedInDatabase: true,
          result: {
            cropName: doc.cropName,
            diseaseName: doc.diseaseName,
            pestName: doc.pestName,
            problemSummary: doc.problemSummary,
            recommendedFertilizers: doc.recommendedFertilizers || [],
            howToUseSteps: doc.howToUseSteps || [],
            organicFertilizers: doc.organicFertilizers || [],
            pestAndDiseaseManagement: doc.pestAndDiseaseManagement || [],
            preventiveMeasures: doc.preventiveMeasures || [],
            safetyPrecautions: doc.safetyPrecautions || [],
            soilTestingRequired: Boolean(doc.soilTestingRequired),
            additionalNotes: doc.additionalNotes || '',
          },
        },
      });
      return;
    }

    const record = sessionAdvisories.get(rawId);
    if (!record) {
      res.status(404).json({
        success: false,
        databaseConnected: false,
        error: 'Advisory record not found in the active session.',
      });
      return;
    }

    res.status(200).json({
      success: true,
      databaseConnected: false,
      data: record,
    });
  } catch (err) {
    next(err);
  }
}

export async function deleteAnalysisByIdController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!rawId || !isSafeIdentifier(rawId)) {
      res.status(400).json({ success: false, error: 'Invalid advisory ID.' });
      return;
    }

    if (isMongoConnected()) {
      if (!mongoose.Types.ObjectId.isValid(rawId)) {
        res.status(404).json({ success: false, error: 'Advisory record not found.' });
        return;
      }

      const deleted = await ImageAnalysisModel.findByIdAndDelete(
        new mongoose.Types.ObjectId(rawId)
      );

      if (!deleted) {
        res.status(404).json({ success: false, error: 'Advisory record not found.' });
        return;
      }

      res.status(200).json({
        success: true,
        databaseConnected: true,
        message: 'Advisory deleted from MongoDB Atlas.',
      });
      return;
    }

    const record = sessionAdvisories.get(rawId);
    if (!record) {
      res.status(404).json({
        success: false,
        databaseConnected: false,
        error: 'Advisory record not found in the active session.',
      });
      return;
    }

    sessionAdvisories.delete(rawId);

    res.status(200).json({
      success: true,
      databaseConnected: false,
      message: 'Removed from current session memory.',
    });
  } catch (err) {
    next(err);
  }
}
