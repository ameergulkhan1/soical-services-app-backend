/**
 * @description Routes for OTP verification
 */
import express from "express";
import { verifyOTPController } from "../../controllers/auth/verifyOTPController.js";
import { validateOTPVerification } from "../../middleware/validationMiddleware.js";

const router = express.Router();

/**
 * @route    POST /api/auth/verify-otp
 * @desc     Verify OTP code for email verification or password reset
 * @access   Public
 */
router.post(
  "/",
  validateOTPVerification,
  verifyOTPController
);

export default router;
