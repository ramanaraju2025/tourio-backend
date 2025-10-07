import { Booking, IBooking } from "../models/booking.model";

import mongoose from "mongoose";

export class BookingRepository {
  async create(data: Partial<IBooking>): Promise<IBooking> {
    return await Booking.create(data);
  }

  async findById(id: string): Promise<IBooking | null> {
    return await Booking.findById(id).populate("tourist guider", "name email");
  }

async findByUser(userId: string, role: string): Promise<IBooking[]> {
  const userObjectId = new mongoose.Types.ObjectId(userId);

  if (role === "guider") {
    return await Booking.find({ guider: userObjectId })
      .populate("tourist", "name email");
  } else {
    return await Booking.find({ tourist: userObjectId })
      .populate("guider", "name email");
  }
}


  async updateStatus(id: string, status: string): Promise<IBooking | null> {
    return await Booking.findByIdAndUpdate(id, { status }, { new: true });
  }

  async deleteById(id: string): Promise<IBooking | null> {
    return await Booking.findByIdAndDelete(id);
  }
}

export const bookingRepo = new BookingRepository();
