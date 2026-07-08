import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import authorize from "../controllers/roleMiddleware.js";
import { getDashboardStats } from "../controllers/adminController.js";

const router = express.Router();

router.get(
  "/dashboard",
  authMiddleware,
  authorize("admin"),
  getDashboardStats
);

export default router;