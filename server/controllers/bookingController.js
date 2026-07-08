import Booking from "../models/Booking.js";
import Hotel from "../models/Hotel.js";
import { transporter } from "../configs/email.js";
import User from "../models/User.js";

// ===============================
// Create Booking
// ===============================

export const createBooking = async (req, res) => {
  try {
    const { hotelId, checkIn, checkOut, guests } = req.body;

    if (!hotelId || !checkIn || !checkOut || !guests) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const hotel = await Hotel.findById(hotelId);

    const user = await User.findById(req.user.id);

if (!user) {
  return res.status(404).json({
    success: false,
    message: "User not found",
  });
}

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: "Hotel not found",
      });
    }

    // Calculate total nights
    const start = new Date(checkIn);
    const end = new Date(checkOut);

    const totalNights = Math.ceil(
      (end - start) / (1000 * 60 * 60 * 24)
    );

    if (totalNights <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid check-in/check-out date",
      });
    }

    const totalPrice =
      totalNights * hotel.pricePerNight;

    const booking = await Booking.create({
      user: req.user.id,
      hotel: hotel._id,
      checkIn,
      checkOut,
      guests,
      totalPrice,
    });
    await transporter.sendMail({
  from: process.env.EMAIL_USER,
  to: user.email,
  subject: "🏨 Booking Confirmation",

  html: `
  <div style="font-family:Arial,sans-serif;max-width:650px;margin:auto;border:1px solid #ddd;border-radius:10px;overflow:hidden">

    <div style="background:#2563eb;padding:25px;text-align:center;color:white;">
      <h1>Hotel Booking Confirmed</h1>
    </div>

    <div style="padding:30px">

      <h2>Hello ${user.username},</h2>

      <p>
        Thank you for booking with us.
        Your reservation has been received successfully.
      </p>

      <table style="width:100%;border-collapse:collapse;margin-top:20px">

        <tr>
          <td style="padding:10px"><b>Hotel</b></td>
          <td>${hotel.name}</td>
        </tr>

        <tr>
          <td style="padding:10px"><b>Location</b></td>
          <td>${hotel.city}</td>
        </tr>

        <tr>
          <td style="padding:10px"><b>Check In</b></td>
          <td>${new Date(checkIn).toDateString()}</td>
        </tr>

        <tr>
          <td style="padding:10px"><b>Check Out</b></td>
          <td>${new Date(checkOut).toDateString()}</td>
        </tr>

        <tr>
          <td style="padding:10px"><b>Guests</b></td>
          <td>${guests}</td>
        </tr>

        <tr>
          <td style="padding:10px"><b>Total Nights</b></td>
          <td>${totalNights}</td>
        </tr>

        <tr>
          <td style="padding:10px"><b>Total Price</b></td>
          <td>₹${totalPrice}</td>
        </tr>

        <tr>
          <td style="padding:10px"><b>Status</b></td>
          <td>Pending</td>
        </tr>

      </table>

      <br>

      <p>
        We look forward to welcoming you.
      </p>

      <p>
        Thank you ❤️
      </p>

    </div>

    <div style="background:#f3f4f6;padding:20px;text-align:center;color:#666">
      © 2026 Luxury Hotel Booking
    </div>

  </div>
`,
});
    res.status(201).json({
      success: true,
      message: "Booking Created Successfully",
      booking,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ===============================
// Get My Bookings
// ===============================

export const getMyBookings = async (req, res) => {
  try {

    const bookings = await Booking.find({
      user: req.user.id,
    })
      .populate("hotel")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      bookings,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ===============================
// Get All Bookings (Admin)
// ===============================

export const getAllBookings = async (req, res) => {
  try {

    const bookings = await Booking.find()
      .populate("user", "username email")
      .populate("hotel", "name city")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      bookings,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ===============================
// Update Booking Status (Admin)
// ===============================

export const updateBookingStatus = async (
  req,
  res
) => {
  try {

    const { id } = req.params;

    const { status } = req.body;

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    booking.status = status;

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking Updated Successfully",
      booking,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ===============================
// Cancel Booking
// ===============================

export const cancelBooking = async (
  req,
  res
) => {
  try {

    const { id } = req.params;

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (
      booking.user.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Access Denied",
      });
    }

    booking.status = "Cancelled";

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking Cancelled",
      booking,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};