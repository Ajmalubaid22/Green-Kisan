import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IRecommendation extends Document {
  userId?: mongoose.Types.ObjectId | string;
  cropName: string;
  growthStage: string;
  problem: string;
  soilInfo?: string;
  recommendation: string;
  fertilizerDetails: {
    name: string;
    category: string;
    nutrientsSupplied: string;
    organicAlternatives: string[];
  }[];
  precautions: string[];
  date: Date;
}

const RecommendationSchema = new Schema<IRecommendation>(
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
    growthStage: {
      type: String,
      required: true,
      trim: true,
    },
    problem: {
      type: String,
      required: true,
      trim: true,
    },
    soilInfo: {
      type: String,
      trim: true,
    },
    recommendation: {
      type: String,
      required: true,
    },
    fertilizerDetails: {
      type: [
        {
          name: { type: String, required: true },
          category: { type: String, required: true },
          nutrientsSupplied: { type: String, required: true },
          organicAlternatives: { type: [String], default: [] },
        },
      ],
      default: [],
    },
    precautions: {
      type: [String],
      default: [],
    },
    date: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
    collection: 'recommendations',
  }
);

export const RecommendationModel: Model<IRecommendation> =
  (mongoose.models.Recommendation as Model<IRecommendation>) ||
  mongoose.model<IRecommendation>('Recommendation', RecommendationSchema);
