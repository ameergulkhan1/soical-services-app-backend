/**
 * @description Routes for password reset functionality
 */
import express from "express";
import { resetPasswordController } from "../../controllers/auth/resetPasswordController.js";
import { validateNewPassword } from "../../middleware/validationMiddleware.js";

const router = express.Router();

/**
 * @route    POST /api/auth/reset-password/:token
 * @desc     Reset password using token issued after OTP verification
 * @access   Public
 */
router.post(
  "/:token",
  validateNewPassword,
  resetPasswordController
);

export default router;
