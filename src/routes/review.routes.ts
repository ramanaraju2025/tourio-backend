import { Router } from "express";
import { authGuard } from "../middlewares/auth.middleware";
import { requireRole } from "../middlewares/role.middleware";
import { ReviewController } from "../controllers/review.controller";

const router = Router();
const controller = new ReviewController();

router.post("/", authGuard, requireRole(["tourist"]), (req, res, next) =>
  controller.addReview(req, res, next)
);

router.get("/guider/:guiderId", authGuard, (req, res, next) =>
  controller.getGuiderReviews(req, res, next)
);

router.get("/my", authGuard, requireRole(["tourist"]), (req, res, next) =>
  controller.getMyReviews(req, res, next)
);

router.delete("/:id", authGuard, requireRole(["tourist"]), (req, res, next) =>
  controller.deleteReview(req, res, next)
);


export default router;
