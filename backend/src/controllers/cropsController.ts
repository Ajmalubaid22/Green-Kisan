import type { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { isMongoConnected } from '../config/database.ts';
import {
  CROPS_DATA,
  ORGANIC_FARMING_METHODS,
  PESTICIDE_SAFETY_SECTIONS,
  PEST_DISEASE_DATA,
  type CropRecord,
} from '../data/agriculturalKnowledge.ts';
import { CropModel } from '../models/Crop.ts';
import { isSafeIdentifier, sanitizeString } from '../utils/validators.ts';

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function toCropSlug(cropName: string): string {
  const lower = cropName.toLowerCase();
  if (lower.startsWith('ragi')) return 'ragi';
  return lower.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export async function getCropsController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const search = sanitizeString(req.query.search, 80);
    const season = sanitizeString(req.query.season, 40);
    const category = sanitizeString(req.query.category, 40);

    if (isMongoConnected()) {
      const filter: Record<string, unknown> = {};
      if (season && season.toLowerCase() !== 'all') {
        filter.season = new RegExp(`^${escapeRegex(season)}$`, 'i');
      }
      if (category && category.toLowerCase() !== 'all') {
        filter.category = new RegExp(`^${escapeRegex(category)}$`, 'i');
      }
      if (search) {
        const pattern = new RegExp(escapeRegex(search), 'i');
        filter.$or = [
          { cropName: pattern },
          { scientificName: pattern },
          { category: pattern },
          { season: pattern },
          { soilRequirements: pattern },
          { commonDiseases: pattern },
          { commonPests: pattern },
        ];
      }

      const docs = await CropModel.find(filter).sort({ cropName: 1 }).lean();
      if (docs.length > 0 || search || season || category) {
        const mapped: CropRecord[] = docs.map((doc) => ({
          id: toCropSlug(doc.cropName),
          cropName: doc.cropName,
          scientificName: doc.scientificName || '',
          season: doc.season as CropRecord['season'],
          category: doc.category as CropRecord['category'],
          soilRequirements: doc.soilRequirements,
          climateRequirements: doc.climateRequirements,
          waterRequirements: doc.waterRequirements,
          fertilizerInformation: doc.fertilizerInformation,
          commonDiseases: doc.commonDiseases || [],
          commonPests: doc.commonPests || [],
          cropMaintenance: doc.cropMaintenance,
          harvestingInformation: doc.harvestingInformation,
        }));

        res.status(200).json({
          success: true,
          count: mapped.length,
          source: 'mongodb_atlas',
          databaseConnected: true,
          data: mapped,
        });
        return;
      }
    }

    const searchLower = search.toLowerCase();
    const seasonLower = season.toLowerCase();
    const categoryLower = category.toLowerCase();

    let results = CROPS_DATA;
    if (seasonLower && seasonLower !== 'all') {
      results = results.filter((crop) => crop.season.toLowerCase() === seasonLower);
    }
    if (categoryLower && categoryLower !== 'all') {
      results = results.filter((crop) => crop.category.toLowerCase() === categoryLower);
    }
    if (searchLower) {
      results = results.filter((crop) => {
        const haystack = [
          crop.cropName,
          crop.scientificName,
          crop.category,
          crop.season,
          crop.soilRequirements,
          ...crop.commonDiseases,
          ...crop.commonPests,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(searchLower);
      });
    }

    res.status(200).json({
      success: true,
      count: results.length,
      source: 'curated_reference_catalog',
      databaseConnected: isMongoConnected(),
      data: results,
    });
  } catch (err) {
    next(err);
  }
}

export async function getCropByIdController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    if (!rawId || !isSafeIdentifier(rawId)) {
      res.status(400).json({ success: false, error: 'Invalid crop identifier.' });
      return;
    }

    if (isMongoConnected()) {
      const doc = mongoose.Types.ObjectId.isValid(rawId)
        ? await CropModel.findById(rawId).lean()
        : await CropModel.findOne({
            cropName: new RegExp(`^${escapeRegex(rawId)}`, 'i'),
          }).lean();

      if (doc) {
        res.status(200).json({
          success: true,
          databaseConnected: true,
          data: {
            id: toCropSlug(doc.cropName),
            cropName: doc.cropName,
            scientificName: doc.scientificName || '',
            season: doc.season,
            category: doc.category,
            soilRequirements: doc.soilRequirements,
            climateRequirements: doc.climateRequirements,
            waterRequirements: doc.waterRequirements,
            fertilizerInformation: doc.fertilizerInformation,
            commonDiseases: doc.commonDiseases || [],
            commonPests: doc.commonPests || [],
            cropMaintenance: doc.cropMaintenance,
            harvestingInformation: doc.harvestingInformation,
          },
        });
        return;
      }
    }

    const crop = CROPS_DATA.find(
      (item) => item.id.toLowerCase() === rawId.toLowerCase()
    );
    if (!crop) {
      res.status(404).json({ success: false, error: 'Crop guide not found.' });
      return;
    }

    res.status(200).json({
      success: true,
      databaseConnected: isMongoConnected(),
      data: crop,
    });
  } catch (err) {
    next(err);
  }
}

export function getPestsController(req: Request, res: Response): void {
  const cropFilter = sanitizeString(req.query.crop, 60).toLowerCase();
  const symptomQuery = sanitizeString(req.query.symptom, 120).toLowerCase();
  const typeFilter = sanitizeString(req.query.type, 20).toLowerCase();

  let results = PEST_DISEASE_DATA;

  if (cropFilter && cropFilter !== 'all') {
    results = results.filter((item) =>
      item.affectedCrops.some((crop) => crop.toLowerCase().includes(cropFilter))
    );
  }
  if (typeFilter && typeFilter !== 'all') {
    results = results.filter((item) => item.type.toLowerCase() === typeFilter);
  }
  if (symptomQuery) {
    const tokens = symptomQuery.split(/\s+/).filter((t) => t.length > 2);
    results = results.filter((item) => {
      const text = [
        item.name,
        ...item.affectedCrops,
        ...item.visibleSymptoms,
        ...item.preventiveMeasures,
      ]
        .join(' ')
        .toLowerCase();
      return tokens.length === 0 || tokens.some((token) => text.includes(token));
    });
  }

  res.status(200).json({
    success: true,
    count: results.length,
    data: results,
  });
}

export function getOrganicMethodsController(_req: Request, res: Response): void {
  res.status(200).json({
    success: true,
    count: ORGANIC_FARMING_METHODS.length,
    data: ORGANIC_FARMING_METHODS,
  });
}

export function getPesticideSafetyController(_req: Request, res: Response): void {
  res.status(200).json({
    success: true,
    count: PESTICIDE_SAFETY_SECTIONS.length,
    data: PESTICIDE_SAFETY_SECTIONS,
  });
}
