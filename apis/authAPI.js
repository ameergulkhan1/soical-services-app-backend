// apis/authApi.js
import express from "express";
import {
  registerController,
  loginController,
  resetPasswordController,
  changePasswordController,
} from "../controllers/auth/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Register new user
router.post("/register", registerController);

// Login user
router.post("/login", loginController);

// Request password reset (send OTP)
router.post("/reset-password", resetPasswordController);

// Change password (authorized users only)
router.put("/change-password", authMiddleware, changePasswordController);

export default router;
