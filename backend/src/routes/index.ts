import { Router } from 'express';
import { getDatabaseHealth } from '../config/database.ts';
import { isGeminiConfigured } from '../config/env.ts';
import {
  analyzeDiseasePestController,
  deleteAnalysisByIdController,
  getAnalysisByIdController,
  getAnalysisHistoryController,
} from '../controllers/analysisController.ts';
import {
  getCropByIdController,
  getCropsController,
  getOrganicMethodsController,
  getPesticideSafetyController,
  getPestsController,
} from '../controllers/cropsController.ts';
import {
  submitContactController,
  submitFeedbackController,
} from '../controllers/feedbackController.ts';
import {
  createRecommendationController,
  getFertilizersController,
  getRecommendationsController,
} from '../controllers/fertilizerController.ts';

export const apiRouter = Router();

// Health check endpoint (Cloud Run & readiness probes)
apiRouter.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'GreenKisan API',
    timestamp: new Date().toISOString(),
    geminiConfigured: isGeminiConfigured(),
    database: getDatabaseHealth(),
  });
});

// Disease & Pest Fertilizer Advisory endpoints (open access — no login required)
apiRouter.post('/advisory/diagnose', analyzeDiseasePestController);
apiRouter.get('/analysis/history', getAnalysisHistoryController);
apiRouter.get('/analysis/:id', getAnalysisByIdController);
apiRouter.delete('/analysis/:id', deleteAnalysisByIdController);

// Crop Management & Agricultural Reference endpoints
apiRouter.get('/crops', getCropsController);
apiRouter.get('/crops/:id', getCropByIdController);
apiRouter.get('/pests', getPestsController);
apiRouter.get('/organic-methods', getOrganicMethodsController);
apiRouter.get('/pesticide-safety', getPesticideSafetyController);

// Fertilizer & Recommendations endpoints (open access — no login required)
apiRouter.get('/fertilizers', getFertilizersController);
apiRouter.post('/recommendations', createRecommendationController);
apiRouter.get('/recommendations', getRecommendationsController);

// Feedback & Contact endpoints
apiRouter.post('/feedback', submitFeedbackController);
apiRouter.post('/contact', submitContactController);
