import Hotel from "../models/Hotel.js";
import Booking from "../models/Booking.js";
import User from "../models/User.js";

export const getDashboardStats = async (req, res) => {
  try {
    const totalHotels = await Hotel.countDocuments();

    const totalUsers = await User.countDocuments();

    const totalBookings = await Booking.countDocuments();

    const bookings = await Booking.find();

    const totalRevenue = bookings.reduce(
      (sum, booking) => sum + booking.totalPrice,
      0
    );

    const recentBookings = await Booking.find()
      .populate("hotel", "name")
      .populate("user", "username")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,

      stats: {
        totalHotels,
        totalUsers,
        totalBookings,
        totalRevenue,
      },

      recentBookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};