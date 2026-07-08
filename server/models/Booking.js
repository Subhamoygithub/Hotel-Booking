import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    hotel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hotel",
      required: true,
    },

    checkIn: {
      type: Date,
      required: true,
    },

    checkOut: {
      type: Date,
      required: true,
    },

    guests: {
      type: Number,
      required: true,
    },

    totalPrice: {
      type: Number,
      required: true,
    },

    // Booking Status
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled"],
      default: "Pending",
    },

    // Payment Status
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Pending",
    },

    // Razorpay Order Id
    orderId: {
      type: String,
      default: "",
    },

    // Razorpay Payment Id
    paymentId: {
      type: String,
      default: "",
    },

    // Razorpay Signature
    signature: {
      type: String,
      default: "",
    },

    // Payment Method
    paymentMethod: {
      type: String,
      default: "Razorpay",
    },

    // Payment Date
    paidAt: {
      type: Date,
      default: null,
    },
    
  },
  {
    timestamps: true,
  }
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;