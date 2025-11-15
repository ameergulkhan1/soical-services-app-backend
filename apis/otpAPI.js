// apis/otpApi.js
import express from "express";
import {
  sendOtpController,
  verifyOtpController,
  resendOtpController,
} from "../controllers/auth/otpController.js";

const router = express.Router();

// Send OTP to email or phone
router.post("/send", sendOtpController);

// Verify received OTP
router.post("/verify", verifyOtpController);

// Resend OTP
router.post("/resend", resendOtpController);

export default router;
