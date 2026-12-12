import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IFertilizerAction {
  name: string;
  type: string;
  nutrientsSupplied: string;
  whyRecommended: string;
  howToUse: string;
}

export interface IOrganicFertilizer {
  name: string;
  benefits: string;
  howToUse: string;
}

export interface IImageAnalysis extends Document {
  userId?: mongoose.Types.ObjectId | string;
  cropName: string;
  diseaseName: string;
  pestName: string;
  growthStage?: string;
  problemSummary: string;
  recommendedFertilizers: IFertilizerAction[];
  howToUseSteps: string[];
  organicFertilizers: IOrganicFertilizer[];
  pestAndDiseaseManagement: string[];
  preventiveMeasures: string[];
  safetyPrecautions: string[];
  soilTestingRequired: boolean;
  additionalNotes: string;
  analysisDate: Date;
}

const ImageAnalysisSchema = new Schema<IImageAnalysis>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      index: true,
    },
    cropName: {
      type: String,
      required: true,
      trim: true,
    },
    diseaseName: {
      type: String,
      required: true,
      trim: true,
    },
    pestName: {
      type: String,
      required: true,
      trim: true,
    },
    growthStage: {
      type: String,
      trim: true,
    },
    problemSummary: {
      type: String,
      required: true,
    },
    recommendedFertilizers: {
      type: [
        {
          name: { type: String, required: true },
          type: { type: String, required: true },
          nutrientsSupplied: { type: String, required: true },
          whyRecommended: { type: String, required: true },
          howToUse: { type: String, required: true },
        },
      ],
      default: [],
    },
    howToUseSteps: {
      type: [String],
      default: [],
    },
    organicFertilizers: {
      type: [
        {
          name: { type: String, required: true },
          benefits: { type: String, required: true },
          howToUse: { type: String, required: true },
        },
      ],
      default: [],
    },
    pestAndDiseaseManagement: {
      type: [String],
      default: [],
    },
    preventiveMeasures: {
      type: [String],
      default: [],
    },
    safetyPrecautions: {
      type: [String],
      default: [],
    },
    soilTestingRequired: {
      type: Boolean,
      default: false,
    },
    additionalNotes: {
      type: String,
      default: '',
    },
    analysisDate: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
    collection: 'crop_advisories',
  }
);

export const ImageAnalysisModel: Model<IImageAnalysis> =
  (mongoose.models.ImageAnalysis as Model<IImageAnalysis>) ||
  mongoose.model<IImageAnalysis>('ImageAnalysis', ImageAnalysisSchema);
