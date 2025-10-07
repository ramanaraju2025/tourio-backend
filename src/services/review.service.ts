import { reviewRepo } from "../repositories/review.repository";
import { UserRepository } from "../repositories/user.repository";
import { ApiError } from "../errors/api.error";
import mongoose from "mongoose";

export class ReviewService {
  private userRepo: UserRepository;

  constructor() {
    this.userRepo = new UserRepository();
  }

  async addReview(reviewerId: string, guiderId: string, rating: number, comment: string) {
    const guider = await this.userRepo.findById(guiderId);
    if (!guider || guider.role !== "guider") throw new ApiError("Guider not found", 404);

    const existing = await reviewRepo.findOne(reviewerId, guiderId);
    if (existing) throw new ApiError("You already reviewed this guider", 400);

    const review = await reviewRepo.create({
      reviewer: new mongoose.Types.ObjectId(reviewerId),
      guider: new mongoose.Types.ObjectId(guiderId),
      rating,
      comment,
    });

    await this.updateGuiderAverageRating(guiderId);
    return review;
  }

  async getGuiderReviews(guiderId: string) {
    return reviewRepo.findByGuider(guiderId);
  }

  async getMyReviews(reviewerId: string) {
    return reviewRepo.findByReviewer(reviewerId);
  }

async deleteReview(reviewId: string, reviewerId: string) {
  const deleted = await reviewRepo.deleteById(reviewId, reviewerId);
  if (!deleted) throw new ApiError("Review not found or not authorized", 404);

  if (deleted.guider) {
    await this.updateGuiderAverageRating(deleted.guider.toString());
  }

  return { success: true, message: "Review deleted successfully" };
}

  private async updateGuiderAverageRating(guiderId: string) {
    const reviews = await reviewRepo.findByGuider(guiderId);
    const avg =
      reviews.length > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        : 0;

    await this.userRepo.updateGuiderRating(guiderId, avg);
  }
}

export const reviewService = new ReviewService();
