// routes/auth/passwordChangedRoutes.js
import express from "express";
import { passwordChangedController } from "../../controllers/auth/passwordChangedController.js";

const router = express.Router();

// @route   GET /api/auth/password-changed
// @desc    Notify user of successful password change
// @access  Public
router.get("/", passwordChangedController);

export default router;
