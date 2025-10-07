import express from "express";
import { bookingController } from "../controllers/booking.controller";
import { authGuard, requireRole } from "../middlewares/auth.middleware";

const router = express.Router();

// Tourist creates a booking
router.post("/", authGuard, requireRole(["tourist"]), (req, res, next) =>
  bookingController.create(req, res, next)
);

// Get my bookings (tourist/guider)
router.get("/my", authGuard, (req, res, next) =>
  bookingController.getMyBookings(req, res, next)
);

// Get booking details
router.get("/:id", authGuard, (req, res, next) =>
  bookingController.getBooking(req, res, next)
);

// Guider updates booking status
router.patch("/:id/status", authGuard, requireRole(["guider"]), (req, res, next) =>
  bookingController.updateStatus(req, res, next)
);

// Delete booking (tourist or guider)
router.delete("/:id", authGuard, (req, res, next) =>
  bookingController.delete(req, res, next)
);

export default router;
