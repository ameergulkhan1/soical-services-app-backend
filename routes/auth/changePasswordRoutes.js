/**
 * @description Routes for password change functionality
 */
import express from "express";
import { changePasswordController } from "../../controllers/auth/changePasswordController.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { validatePasswordChange } from "../../middleware/validationMiddleware.js";

const router = express.Router();

/**
 * @route    PUT /api/auth/change-password
 * @desc     Change password for authenticated user
 * @access   Private
 * @requires Authentication
 */
router.put(
  "/",
  authMiddleware,
  validatePasswordChange,
  changePasswordController
);

export default router;
