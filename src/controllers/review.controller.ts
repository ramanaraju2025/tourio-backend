import { Request, Response, NextFunction } from "express";
import { reviewService } from "../services/review.service";

export class ReviewController {
  async addReview(req: Request, res: Response, next: NextFunction) {
    try {
      const { guiderId, rating, comment } = req.body;
      const reviewerId = (req as any).user.userId;
      const review = await reviewService.addReview(reviewerId, guiderId, rating, comment);
      res.status(201).json({ success: true, review });
    } catch (err) {
      next(err);
    }
  }

  async getGuiderReviews(req: Request, res: Response, next: NextFunction) {
    try {
      const guiderId = req.params.guiderId;
      const reviews = await reviewService.getGuiderReviews(guiderId);
      res.json({ success: true, reviews });
    } catch (err) {
      next(err);
    }
  }

  async getMyReviews(req: Request, res: Response, next: NextFunction) {
    try {
      const reviewerId = (req as any).user.userId;
      const reviews = await reviewService.getMyReviews(reviewerId);
      res.json({ success: true, reviews });
    } catch (err) {
      next(err);
    }
  }

  async deleteReview(req: Request, res: Response, next: NextFunction) {
    try {
      const reviewId = req.params.id;
      const reviewerId = (req as any).user.userId;
      await reviewService.deleteReview(reviewId, reviewerId);
      res.json({ success: true, message: "Review deleted" });
    } catch (err) {
      next(err);
    }
  }
}
