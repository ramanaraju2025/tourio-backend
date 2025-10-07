import mongoose, { Schema, Document } from "mongoose";

export interface IBooking extends Document {
  tourist: mongoose.Types.ObjectId;
  guider: mongoose.Types.ObjectId;
  date: Date;
  status: "pending" | "accepted" | "rejected" | "completed" | "cancelled";
  message?: string;
}

const bookingSchema = new Schema<IBooking>(
  {
    tourist: { type: Schema.Types.ObjectId, ref: "User", required: true },
    guider: { type: Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: Date, required: true },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected", "completed", "cancelled"],
      default: "pending",
    },
    message: { type: String },
  },
  { timestamps: true }
);

export const Booking = mongoose.model<IBooking>("Booking", bookingSchema);
