import mongoose, { Schema, Document } from "mongoose";

export interface IReview extends Document {
  reviewer: mongoose.Types.ObjectId; // Tourist ID
  guider: mongoose.Types.ObjectId;   // Guider ID
  rating: number;
  comment: string;
}

const reviewSchema = new Schema<IReview>(
  {
    reviewer: { type: Schema.Types.ObjectId, ref: "User", required: true },
    guider: { type: Schema.Types.ObjectId, ref: "User", required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, trim: true },
  },
  { timestamps: true }
);

export const Review = mongoose.model<IReview>("Review", reviewSchema);
