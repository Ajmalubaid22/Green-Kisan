import crypto from 'crypto';
import type { NextFunction, Request, Response } from 'express';
import { isMongoConnected } from '../config/database.ts';
import {
  CROPS_DATA,
  FERTILIZERS_DATA,
  type FertilizerRecord,
} from '../data/agriculturalKnowledge.ts';
import { RecommendationModel } from '../models/Recommendation.ts';
import {
  containsMongoOperatorKeys,
  sanitizeString,
} from '../utils/validators.ts';

export interface GeneratedRecommendation {
  id: string;
  cropName: string;
  growthStage: string;
  problem: string;
  soilInfo: string;
  recommendationSummary: string;
  recommendedFertilizers: FertilizerRecord[];
  organicPriorityNotes: string[];
  precautions: string[];
  soilTestingRecommended: boolean;
  date: string;
  persistedInDatabase: boolean;
}

const sessionRecommendations = new Map<string, GeneratedRecommendation>();

export function getFertilizersController(req: Request, res: Response): void {
  const category = sanitizeString(req.query.category, 60).toLowerCase();
  const search = sanitizeString(req.query.search, 80).toLowerCase();

  let results = FERTILIZERS_DATA;

  if (category && category !== 'all') {
    results = results.filter((f) => f.category.toLowerCase().includes(category));
  }
  if (search) {
    results = results.filter((f) => {
      const text = [
        f.name,
        f.category,
        f.nutrientsSupplied,
        ...f.benefits,
        ...f.organicAlternatives,
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(search);
    });
  }

  res.status(200).json({
    success: true,
    count: results.length,
    databaseConnected: isMongoConnected(),
    data: results,
  });
}

function selectRelevantFertilizers(
  growthStage: string,
  problem: string,
  soilInfo: string
): FertilizerRecord[] {
  const combined = `${growthStage} ${problem} ${soilInfo}`.toLowerCase();
  const pickedIds = new Set<string>();

  if (combined.includes('nitrogen') || combined.includes('yellow') || combined.includes('leafy')) {
    pickedIds.add('urea');
    pickedIds.add('vermicompost');
    pickedIds.add('biofertilizers');
    pickedIds.add('neem-cake');
  }
  if (
    combined.includes('phosphorus') ||
    combined.includes('purple') ||
    combined.includes('root') ||
    combined.includes('basal') ||
    combined.includes('seedling')
  ) {
    pickedIds.add('dap');
    pickedIds.add('biofertilizers');
    pickedIds.add('compost');
  }
  if (
    combined.includes('potassium') ||
    combined.includes('potash') ||
    combined.includes('scorch') ||
    combined.includes('fruit') ||
    combined.includes('flower') ||
    combined.includes('tuber')
  ) {
    pickedIds.add('potash');
    pickedIds.add('npk');
    pickedIds.add('vermicompost');
  }
  if (
    combined.includes('organic') ||
    combined.includes('soil') ||
    combined.includes('carbon') ||
    combined.includes('dry')
  ) {
    pickedIds.add('vermicompost');
    pickedIds.add('fym');
    pickedIds.add('compost');
    pickedIds.add('biofertilizers');
  }
  if (
    combined.includes('nematode') ||
    combined.includes('pest') ||
    combined.includes('wilt') ||
    combined.includes('blight')
  ) {
    pickedIds.add('neem-cake');
    pickedIds.add('vermicompost');
    pickedIds.add('compost');
  }

  if (pickedIds.size === 0) {
    pickedIds.add('vermicompost');
    pickedIds.add('npk');
    pickedIds.add('biofertilizers');
    pickedIds.add('compost');
  }

  return FERTILIZERS_DATA.filter((item) => pickedIds.has(item.id));
}

export async function createRecommendationController(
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
    const growthStage = sanitizeString(req.body?.growthStage, 80);
    const problem = sanitizeString(req.body?.problem, 240);
    const soilInfo = sanitizeString(req.body?.soilInfo, 240);

    if (!cropName) {
      res.status(400).json({ success: false, error: 'Please select or enter a crop name.' });
      return;
    }
    if (!growthStage) {
      res.status(400).json({ success: false, error: 'Please select the current crop growth stage.' });
      return;
    }
    if (!problem) {
      res.status(400).json({ success: false, error: 'Please specify the crop problem or nutrition goal.' });
      return;
    }

    const matchedCrop = CROPS_DATA.find(
      (c) =>
        c.cropName.toLowerCase() === cropName.toLowerCase() || c.id === cropName.toLowerCase()
    );

    const recommendedFertilizers = selectRelevantFertilizers(growthStage, problem, soilInfo);

    const cropNutrientContext = matchedCrop
      ? matchedCrop.fertilizerInformation
      : 'Combine well-decomposed organic matter with soil-test guided primary nutrients suited to the crop growth stage.';

    const recommendationSummary = `For ${cropName} during the ${growthStage} stage addressing "${problem}", GreenKisan recommends prioritizing soil health amendments alongside targeted nutrient categories below. ${cropNutrientContext}`;

    const organicPriorityNotes = [
      'Start with well-decomposed Vermicompost, Compost, or Farmyard Manure to strengthen soil structure and root absorption.',
      'Pair legumes, cereals, and vegetables with crop-matched Biofertilizers (such as Rhizobium, Azospirillum, or PSB) per certified packet directions.',
      'Use Neem Cake during bed preparation when soil pests or rapid nitrogen loss are concerns.',
    ];

    const precautions = [
      'Never guess or invent fertilizer dosages. Confirm exact quantities using a certified laboratory Soil Health Card or local Krishi Vigyan Kendra advisory.',
      'Always read verified product labels before applying synthetic fertilizers or microbial biofertilizers.',
      'Do not mix live microbial biofertilizers directly with chemical fertilizers or fungicides.',
      'Avoid applying fertilizers immediately before heavy downpours to prevent nutrient leaching and water pollution.',
    ];

    const nowIso = new Date().toISOString();

    if (isMongoConnected()) {
      const created = await RecommendationModel.create({
        cropName,
        growthStage,
        problem,
        soilInfo: soilInfo || 'Not provided — laboratory soil testing recommended',
        recommendation: recommendationSummary,
        fertilizerDetails: recommendedFertilizers.map((f) => ({
          name: f.name,
          category: f.category,
          nutrientsSupplied: f.nutrientsSupplied,
          organicAlternatives: f.organicAlternatives,
        })),
        precautions,
        date: new Date(nowIso),
      });

      const record: GeneratedRecommendation = {
        id: String(created._id),
        cropName,
        growthStage,
        problem,
        soilInfo: soilInfo || 'Not provided — laboratory soil testing recommended',
        recommendationSummary,
        recommendedFertilizers,
        organicPriorityNotes,
        precautions,
        soilTestingRecommended: !soilInfo || soilInfo.toLowerCase().includes('unknown'),
        date: created.date.toISOString(),
        persistedInDatabase: true,
      };

      res.status(201).json({
        success: true,
        databaseConnected: true,
        persistenceStatus: 'mongodb_atlas',
        message: 'Recommendation saved permanently to MongoDB Atlas.',
        data: record,
      });
      return;
    }

    const record: GeneratedRecommendation = {
      id: `rec_${crypto.randomBytes(8).toString('hex')}`,
      cropName,
      growthStage,
      problem,
      soilInfo: soilInfo || 'Not provided — laboratory soil testing recommended',
      recommendationSummary,
      recommendedFertilizers,
      organicPriorityNotes,
      precautions,
      soilTestingRecommended: !soilInfo || soilInfo.toLowerCase().includes('unknown'),
      date: nowIso,
      persistedInDatabase: false,
    };

    sessionRecommendations.set(record.id, record);

    res.status(201).json({
      success: true,
      databaseConnected: false,
      persistenceStatus: 'pending_mongodb_atlas',
      message:
        'Saved to your active session. Add MONGODB_URI in Settings > Secrets for permanent MongoDB Atlas storage.',
      data: record,
    });
  } catch (err) {
    next(err);
  }
}

export async function getRecommendationsController(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (isMongoConnected()) {
      const docs = await RecommendationModel.find()
        .sort({ date: -1 })
        .limit(50)
        .lean();

      const records: GeneratedRecommendation[] = docs.map((doc) => ({
        id: String(doc._id),
        cropName: doc.cropName,
        growthStage: doc.growthStage,
        problem: doc.problem,
        soilInfo: doc.soilInfo || '',
        recommendationSummary: doc.recommendation,
        recommendedFertilizers: (doc.fertilizerDetails || []).map((fd, idx) => {
          const matched = FERTILIZERS_DATA.find((f) => f.name === fd.name);
          return (
            matched || {
              id: `saved-${idx}`,
              name: fd.name,
              category: fd.category as FertilizerRecord['category'],
              nutrientsSupplied: fd.nutrientsSupplied,
              benefits: [],
              generalUsageInstructions: '',
              organicAlternatives: fd.organicAlternatives || [],
              safetyPrecautions: [],
              suitableStages: [],
              targetProblems: [],
            }
          );
        }),
        organicPriorityNotes: [],
        precautions: doc.precautions || [],
        soilTestingRecommended: !doc.soilInfo,
        date: doc.date ? new Date(doc.date).toISOString() : new Date().toISOString(),
        persistedInDatabase: true,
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

    const records = Array.from(sessionRecommendations.values()).sort((a, b) =>
      b.date.localeCompare(a.date)
    );

    res.status(200).json({
      success: true,
      databaseConnected: false,
      persistenceStatus: 'pending_mongodb_atlas',
      message:
        'Showing recommendations from this session. Add MONGODB_URI in Settings > Secrets for permanent MongoDB Atlas storage.',
      data: records,
    });
  } catch (err) {
    next(err);
  }
}
