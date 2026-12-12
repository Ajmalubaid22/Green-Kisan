import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface ICrop extends Document {
  cropName: string;
  scientificName?: string;
  season: string;
  category: string;
  soilRequirements: string;
  climateRequirements: string;
  waterRequirements: string;
  fertilizerInformation: string;
  commonDiseases: string[];
  commonPests: string[];
  cropMaintenance: string;
  harvestingInformation: string;
}

const CropSchema = new Schema<ICrop>(
  {
    cropName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    scientificName: {
      type: String,
      trim: true,
    },
    season: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    soilRequirements: {
      type: String,
      required: true,
    },
    climateRequirements: {
      type: String,
      required: true,
    },
    waterRequirements: {
      type: String,
      required: true,
    },
    fertilizerInformation: {
      type: String,
      required: true,
    },
    commonDiseases: {
      type: [String],
      default: [],
    },
    commonPests: {
      type: [String],
      default: [],
    },
    cropMaintenance: {
      type: String,
      required: true,
    },
    harvestingInformation: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    collection: 'crops',
  }
);

export const CropModel: Model<ICrop> =
  (mongoose.models.Crop as Model<ICrop>) || mongoose.model<ICrop>('Crop', CropSchema);
