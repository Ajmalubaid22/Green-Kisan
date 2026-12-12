import { GoogleGenAI, Type, type GenerateContentResponse } from '@google/genai';
import { isGeminiConfigured } from '../config/env.ts';

export interface FertilizerActionItem {
  name: string;
  type: string;
  nutrientsSupplied: string;
  whyRecommended: string;
  howToUse: string;
}

export interface OrganicFertilizerItem {
  name: string;
  benefits: string;
  howToUse: string;
}

export interface CropAdvisoryResult {
  cropName: string;
  diseaseName: string;
  pestName: string;
  problemSummary: string;
  recommendedFertilizers: FertilizerActionItem[];
  howToUseSteps: string[];
  organicFertilizers: OrganicFertilizerItem[];
  pestAndDiseaseManagement: string[];
  preventiveMeasures: string[];
  safetyPrecautions: string[];
  soilTestingRequired: boolean;
  additionalNotes: string;
}

const ADVISOR_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-4-hydrogen',
] as const;

const MODEL_TIMEOUT_MS = 15000;

const SYSTEM_INSTRUCTION = `You are GreenKisan Agricultural Advisor, an expert agronomy assistant helping farmers choose the right fertilizers, learn how to apply them properly, and adopt organic fertilizers when dealing with crop diseases and pests.

STRICT AGRONOMY & SAFETY RULES:
1. When a farmer enters a disease name, pest name, or both (plus optional crop name and stage), explain clearly:
   - Which fertilizers help strengthen crop recovery and nutrition (including Urea, DAP, NPK, Potash, micronutrients, or soil conditioners ONLY when agronomically appropriate—for example, warn against excess Nitrogen when aphids, blast, or blights are active!).
   - Clear, practical, step-by-step "How to Use" instructions (timing, placement near root zone vs foliar/basal, soil moisture before applying, splitting applications, and checking product labels).
   - Practical Organic Fertilizer recommendations (such as Vermicompost, Farmyard Manure, Compost, Neem Cake, Biofertilizers like Trichoderma/PSB/Azospirillum) and how to apply them.
   - Responsible disease & pest management (Integrated Pest Management, neem/biological care, sanitation).
2. SAFETY BOUNDARY: Never fabricate exact chemical pesticide spray dosages or risky synthetic rates. For exact quantities per acre/hectare, direct the farmer to their laboratory Soil Health Card, verified product label, or local Krishi Vigyan Kendra (agricultural extension office).
3. If the farmer provides a misspelled or unclear disease/pest name, interpret it helpfully if recognizable or explain the uncertainty clearly in "additionalNotes".
4. Use plain, practical, easy-to-follow farmer-friendly English.
5. Return ONLY valid JSON adhering strictly to the provided schema.`;

const ADVISORY_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    cropName: {
      type: Type.STRING,
      description: 'Crop name provided by the farmer or "General Crops" if not specified.',
    },
    diseaseName: {
      type: Type.STRING,
      description: 'Normalized disease name entered, or "None specified".',
    },
    pestName: {
      type: Type.STRING,
      description: 'Normalized pest name entered, or "None specified".',
    },
    problemSummary: {
      type: Type.STRING,
      description:
        'Clear 2–3 sentence explanation of how the stated disease/pest affects plant health and why balanced nutrition and organic soil care help recovery.',
    },
    recommendedFertilizers: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: 'Fertilizer name (e.g., Potash (MOP/SOP), Balanced NPK, Neem Cake, Calcium/Micronutrient support).' },
          type: { type: Type.STRING, description: 'Category (e.g., Mineral / Synthetic, Soil Conditioner, Micronutrient).' },
          nutrientsSupplied: { type: Type.STRING, description: 'Key nutrients supplied.' },
          whyRecommended: { type: Type.STRING, description: 'Why this fertilizer helps the crop recover or resist the stated disease/pest.' },
          howToUse: { type: Type.STRING, description: 'Clear practical application method and timing (soil placement, moisture, split timing; refer to Soil Health Card/label for exact quantities).' },
        },
        required: ['name', 'type', 'nutrientsSupplied', 'whyRecommended', 'howToUse'],
      },
      description: '2 to 4 suitable fertilizers recommended for this crop condition.',
    },
    howToUseSteps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Step-by-step field instructions on how to apply the fertilizers safely and effectively.',
    },
    organicFertilizers: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: 'Organic fertilizer or biofertilizer name (e.g., Vermicompost, Neem Cake, Well-Rotted Farmyard Manure, Biofertilizers).' },
          benefits: { type: Type.STRING, description: 'How this organic fertilizer improves soil health and helps the crop cope with the disease/pest.' },
          howToUse: { type: Type.STRING, description: 'Simple step-by-step instructions on how to prepare/apply it in the field.' },
        },
        required: ['name', 'benefits', 'howToUse'],
      },
      description: '2 to 4 recommended organic fertilizers with clear usage instructions.',
    },
    pestAndDiseaseManagement: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Practical IPM, biological control, and sanitation steps targeting the entered disease and/or pest.',
    },
    preventiveMeasures: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Irrigation, drainage, crop rotation, and field hygiene steps to stop recurrence.',
    },
    safetyPrecautions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Important fertilizer & pesticide safety rules (avoiding excess nitrogen, reading labels, protective gear, soil testing).',
    },
    soilTestingRequired: {
      type: Type.BOOLEAN,
      description: 'True when laboratory soil testing is recommended before applying synthetic fertilizers.',
    },
    additionalNotes: {
      type: Type.STRING,
      description: 'Helpful closing note, nutrient caution (e.g. avoid over-applying urea during pest outbreaks), and local extension reminder.',
    },
  },
  required: [
    'cropName',
    'diseaseName',
    'pestName',
    'problemSummary',
    'recommendedFertilizers',
    'howToUseSteps',
    'organicFertilizers',
    'pestAndDiseaseManagement',
    'preventiveMeasures',
    'safetyPrecautions',
    'soilTestingRequired',
    'additionalNotes',
  ],
};

function getGeminiClient(): GoogleGenAI {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 12);
}

function normalizeFertilizerItems(value: unknown): FertilizerActionItem[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      name: typeof item.name === 'string' && item.name.trim() ? item.name.trim() : 'Balanced Crop Nutrition',
      type: typeof item.type === 'string' && item.type.trim() ? item.type.trim() : 'Fertilizer',
      nutrientsSupplied:
        typeof item.nutrientsSupplied === 'string' && item.nutrientsSupplied.trim()
          ? item.nutrientsSupplied.trim()
          : 'Essential macronutrients',
      whyRecommended:
        typeof item.whyRecommended === 'string' && item.whyRecommended.trim()
          ? item.whyRecommended.trim()
          : 'Supports plant vigor and stress recovery.',
      howToUse:
        typeof item.howToUse === 'string' && item.howToUse.trim()
          ? item.howToUse.trim()
          : 'Apply into moist soil near the root zone according to Soil Health Card or product label directions.',
    }))
    .slice(0, 8);
}

function normalizeOrganicItems(value: unknown): OrganicFertilizerItem[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      name: typeof item.name === 'string' && item.name.trim() ? item.name.trim() : 'Vermicompost',
      benefits:
        typeof item.benefits === 'string' && item.benefits.trim()
          ? item.benefits.trim()
          : 'Improves soil microbial health and gentle nutrient uptake.',
      howToUse:
        typeof item.howToUse === 'string' && item.howToUse.trim()
          ? item.howToUse.trim()
          : 'Mix well-decomposed organic matter into topsoil around the root zone before watering.',
    }))
    .slice(0, 8);
}

function validateAndNormalizeAdvisory(
  raw: unknown,
  fallback: { cropName: string; diseaseName: string; pestName: string }
): CropAdvisoryResult {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('AI returned a malformed advisory structure.');
  }
  const obj = raw as Record<string, unknown>;

  return {
    cropName:
      typeof obj.cropName === 'string' && obj.cropName.trim()
        ? obj.cropName.trim()
        : fallback.cropName || 'General Crops',
    diseaseName:
      typeof obj.diseaseName === 'string' && obj.diseaseName.trim()
        ? obj.diseaseName.trim()
        : fallback.diseaseName || 'None specified',
    pestName:
      typeof obj.pestName === 'string' && obj.pestName.trim()
        ? obj.pestName.trim()
        : fallback.pestName || 'None specified',
    problemSummary:
      typeof obj.problemSummary === 'string' && obj.problemSummary.trim()
        ? obj.problemSummary.trim()
        : 'Balanced soil nutrition and organic conditioning support crop recovery alongside Integrated Pest Management.',
    recommendedFertilizers: normalizeFertilizerItems(obj.recommendedFertilizers),
    howToUseSteps: normalizeStringArray(obj.howToUseSteps),
    organicFertilizers: normalizeOrganicItems(obj.organicFertilizers),
    pestAndDiseaseManagement: normalizeStringArray(obj.pestAndDiseaseManagement),
    preventiveMeasures: normalizeStringArray(obj.preventiveMeasures),
    safetyPrecautions: normalizeStringArray(obj.safetyPrecautions),
    soilTestingRequired: Boolean(obj.soilTestingRequired),
    additionalNotes:
      typeof obj.additionalNotes === 'string' && obj.additionalNotes.trim()
        ? obj.additionalNotes.trim()
        : 'Confirm exact fertilizer quantities using a certified laboratory soil test and verified product labels.',
  };
}

export interface AnalyzeDiseasePestInput {
  cropName?: string;
  diseaseName?: string;
  pestName?: string;
  growthStage?: string;
  notes?: string;
}

export class GeminiConfigError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 503) {
    super(message);
    this.name = 'GeminiConfigError';
    this.statusCode = statusCode;
  }
}

function formatFriendlyGeminiError(rawMessage: string): string {
  if (
    rawMessage.includes('503') ||
    rawMessage.includes('UNAVAILABLE') ||
    rawMessage.toLowerCase().includes('high demand')
  ) {
    return 'Google Gemini is temporarily busy due to high demand. Please wait a few seconds and try again.';
  }
  return 'Could not generate fertilizer and organic recommendations right now. Please try again shortly.';
}

export async function analyzeDiseasePestWithGemini(
  input: AnalyzeDiseasePestInput
): Promise<CropAdvisoryResult> {
  if (!isGeminiConfigured()) {
    throw new GeminiConfigError(
      'Google Gemini API key is not configured on the server. Set GEMINI_API_KEY in your backend environment variables (or Settings > Secrets) to enable AI fertilizer & organic advice.',
      503
    );
  }

  const ai = getGeminiClient();

  const promptParts: string[] = [
    'A farmer needs practical fertilizer guidance, step-by-step usage instructions, and organic fertilizer recommendations for the following field issue:',
  ];
  if (input.cropName) promptParts.push(`- Crop Name: ${input.cropName}`);
  if (input.diseaseName) promptParts.push(`- Disease Name: ${input.diseaseName}`);
  if (input.pestName) promptParts.push(`- Pest Name: ${input.pestName}`);
  if (input.growthStage) promptParts.push(`- Growth Stage: ${input.growthStage}`);
  if (input.notes) promptParts.push(`- Additional Field Notes: ${input.notes}`);

  promptParts.push(
    'Provide: (1) which fertilizers to use and why, (2) clear step-by-step instructions on how to use them safely (without inventing exact chemical dosages), (3) recommended organic fertilizers and how to apply them, and (4) practical pest/disease management and preventive steps.'
  );

  let lastError: unknown;

  for (const modelName of ADVISOR_MODELS) {
    const maxAttempts = 2;
    let shouldTryNextModel = false;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const response: GenerateContentResponse = await ai.models.generateContent({
          model: modelName,
          contents: promptParts.join('\n'),
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            responseMimeType: 'application/json',
            responseSchema: ADVISORY_RESPONSE_SCHEMA,
            abortSignal: AbortSignal.timeout(MODEL_TIMEOUT_MS),
          },
        });

        const rawText = (response.text ?? '').trim();
        if (!rawText) {
          throw new Error('Gemini returned an empty response.');
        }

        const parsedJson: unknown = JSON.parse(rawText);
        return validateAndNormalizeAdvisory(parsedJson, {
          cropName: input.cropName || 'General Crops',
          diseaseName: input.diseaseName || 'None specified',
          pestName: input.pestName || 'None specified',
        });
      } catch (error) {
        lastError = error;
        const errMsg = error instanceof Error ? error.message : String(error);
        const errName = error instanceof Error ? error.name : '';

        if (
          errMsg.includes('API_KEY_INVALID') ||
          errMsg.includes('PERMISSION_DENIED') ||
          errMsg.includes('400') ||
          errMsg.includes('403')
        ) {
          shouldTryNextModel = false;
          break;
        }

        const isTransientOrTimeout =
          errName === 'TimeoutError' ||
          errName === 'AbortError' ||
          errMsg.includes('503') ||
          errMsg.includes('429') ||
          errMsg.includes('UNAVAILABLE') ||
          errMsg.includes('RESOURCE_EXHAUSTED') ||
          errMsg.toLowerCase().includes('high demand') ||
          errMsg.toLowerCase().includes('aborted');

        if (isTransientOrTimeout) {
          // Immediately fail over to the next model on overload, quota, or timeout.
          shouldTryNextModel = true;
          break;
        }

        if (attempt < maxAttempts) {
          await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
        } else {
          shouldTryNextModel = true;
        }
      }
    }

    if (!shouldTryNextModel) {
      break;
    }
  }

  const message = lastError instanceof Error ? lastError.message : 'Unknown Gemini API error';
  if (
    message.includes('API_KEY_INVALID') ||
    message.includes('PERMISSION_DENIED') ||
    message.includes('403')
  ) {
    throw new GeminiConfigError(
      'The configured Gemini API key was rejected. Please verify GEMINI_API_KEY in Settings > Secrets.',
      403
    );
  }
  if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
    throw new GeminiConfigError(
      'The Gemini API quota has been temporarily reached. Please wait a moment and try again.',
      429
    );
  }
  throw new GeminiConfigError(formatFriendlyGeminiError(message), 503);
}
