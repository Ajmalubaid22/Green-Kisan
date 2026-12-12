import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IFeedback extends Document {
  userId?: mongoose.Types.ObjectId | string;
  farmerName?: string;
  rating: number;
  comments: string;
  date: Date;
}

const FeedbackSchema = new Schema<IFeedback>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      index: true,
    },
    farmerName: {
      type: String,
      trim: true,
      maxlength: 120,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comments: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1500,
    },
    date: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
    collection: 'feedback',
  }
);

export const FeedbackModel: Model<IFeedback> =
  (mongoose.models.Feedback as Model<IFeedback>) ||
  mongoose.model<IFeedback>('Feedback', FeedbackSchema);
