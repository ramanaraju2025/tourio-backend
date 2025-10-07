import { Request, Response, NextFunction } from "express";
import { bookingService } from "../services/booking.service";
import { console } from "inspector";

// Extend Express Request type to include 'user'
declare global {
  namespace Express {
    interface User {
      userId: any;
      id: string;
      role: string;
      // add other properties if needed
    }
    interface Request {
      user: User;
    }
  }
}

export class BookingController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { guiderId, date, message } = req.body;
      const booking = await bookingService.createBooking(req.user.id, guiderId, date, message);
      res.status(201).json({ success: true, booking });
    } catch (err) {
      next(err);
    }
  }

async getMyBookings(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.user.userId;
    const role = req.user.role;
    const bookings = await bookingService.getUserBookings(userId, role);
    res.json({ success: true, bookings });
  } catch (err) {
    next(err);
  }
}


  async getBooking(req: Request, res: Response, next: NextFunction) {
    try {
      const booking = await bookingService.getBookingDetails(req.params.id);
      res.json({ success: true, booking });
    } catch (err) {
      next(err);
    }
  }

  async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const { status } = req.body;
      const booking = await bookingService.updateBookingStatus(req.params.id, req.user.id, status);
      res.json({ success: true, booking });
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await bookingService.deleteBooking(req.params.id, req.user.id);
      res.json({ success: true, message: "Booking deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}

export const bookingController = new BookingController();
