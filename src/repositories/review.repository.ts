import mongoose from "mongoose";
import { Review, IReview } from "../models/review.model";

export class ReviewRepository {
  findById(reviewId: string) {
      throw new Error("Method not implemented.");
  }
  async create(data: Partial<IReview>) {
    const review = new Review(data);
    return review.save();
  }

  async findByGuider(guiderId: string) {
    return Review.find({ guider: guiderId })
      .populate("reviewer", "name email")
      .populate("guider", "name email");
  }

  async findByReviewer(reviewerId: string) {
    return Review.find({ reviewer: reviewerId }).populate("guider", "name");
  }

  async findOne(reviewerId: string, guiderId: string) {
    return Review.findOne({ reviewer: reviewerId, guider: guiderId });
  }

async deleteById(id: string, reviewerId: string) {
  const reviewObjectId = new mongoose.Types.ObjectId(id);
  const reviewerObjectId = new mongoose.Types.ObjectId(reviewerId);

  // Return deleted document so we can access guider
  return Review.findOneAndDelete({
    _id: reviewObjectId,
    reviewer: reviewerObjectId,
  }).lean(); // or remove .lean() if you want a Mongoose document
}
}

export const reviewRepo = new ReviewRepository();
