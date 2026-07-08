import express from "express";
import { login, Registration } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import authorize from "../controllers/roleMiddleware.js";



const authRouter = express.Router();

authRouter.post(
  "/register",Registration
);
authRouter.post("/login",login);
// authRouter.post("/google",googleLogin);

// protected route
authRouter.get("/profile", authMiddleware, (req, res) => {
  res.json({
    success: true,
    message: "Protected Route",
    user:req.user
  });
});
authRouter.get(
  "/admin",
  authMiddleware,
  authorize("admin"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Admin",
    });
  }
);

export default authRouter;
