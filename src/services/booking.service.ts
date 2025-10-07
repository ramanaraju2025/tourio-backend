import mongoose from "mongoose";
import { bookingRepo } from "../repositories/booking.repository";
import { UserRepository } from "../repositories/user.repository";
import { ApiError } from "../errors/api.error";

export class BookingService {
  private userRepo: UserRepository;

  constructor() {
    this.userRepo = new UserRepository();
  }

  async createBooking(touristId: string, guiderId: string, date?: string, message?: string) {
    const guider = await this.userRepo.findById(guiderId);
    if (!guider || guider.role !== "guider") throw new ApiError("Guider not found", 404);

    const booking = await bookingRepo.create({
      tourist: new mongoose.Types.ObjectId(touristId),
      guider: new mongoose.Types.ObjectId(guiderId),
      date: date ? new Date(date) : undefined,
      message,
    });

    return booking;
  }

  async getUserBookings(userId: string, role: string) { console.log("findByUser()", { userId, role });
    return bookingRepo.findByUser(userId, role);
  }

  async getBookingDetails(bookingId: string) {
    const booking = await bookingRepo.findById(bookingId);
    if (!booking) throw new ApiError("Booking not found", 404);
    return booking;
  }

  async updateBookingStatus(bookingId: string, guiderId: string, status: string) {
    const booking = await bookingRepo.findById(bookingId);
    if (!booking) throw new ApiError("Booking not found", 404);
    if (booking.guider.toString() !== guiderId) throw new ApiError("Unauthorized", 403);

    return bookingRepo.updateStatus(bookingId, status);
  }

 async deleteBooking(bookingId: string, userId: string) {
  const booking = await bookingRepo.findById(bookingId);
  if (!booking) throw new ApiError("Booking not found", 404);

  // Defensive checks to avoid calling toString() on null
  const touristId = booking.tourist ? booking.tourist.toString() : null;
  const guiderId = booking.guider ? booking.guider.toString() : null;

  if (touristId !== userId && guiderId !== userId) {
    throw new ApiError("Unauthorized", 403);
  }

  await bookingRepo.deleteById(bookingId);
  return { success: true, message: "Booking deleted successfully" };
}

}

export const bookingService = new BookingService();
