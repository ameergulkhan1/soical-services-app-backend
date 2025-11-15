/**
 * @description Routes for password recovery functionality
 */
import express from "express";
import { forgotPassword } from "../../controllers/auth/forgotPasswordController.js";
import { validateEmail } from "../../middleware/validationMiddleware.js";

const router = express.Router();

/**
 * @route    POST /api/auth/forgot-password
 * @desc     Request password reset OTP
 * @access   Public
 */
router.post(
  "/",
  validateEmail,
  forgotPassword
);

export default router;
