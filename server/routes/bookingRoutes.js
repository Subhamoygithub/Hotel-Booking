import express from "express";
import {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
  cancelBooking,
} from "../controllers/bookingController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import authorize from "../controllers/roleMiddleware.js";

const bookingRouter = express.Router();

bookingRouter.post(
  "/",
  authMiddleware,
  createBooking
);

bookingRouter.get(
  "/my",
  authMiddleware,
  getMyBookings
);

bookingRouter.get(
  "/",
  authMiddleware,
  authorize("admin"),
  getAllBookings
);

bookingRouter.put(
  "/:id",
  authMiddleware,
  authorize("admin"),
  updateBookingStatus
);

bookingRouter.put(
  "/cancel/:id",
  authMiddleware,
  cancelBooking
);

export default bookingRouter;