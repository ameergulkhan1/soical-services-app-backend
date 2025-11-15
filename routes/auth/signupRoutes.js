import express from "express";
import { signupController } from "../../controllers/auth/signupController.js";

const router = express.Router();

// @route   POST /api/auth/signup
// @desc    Register new user
// @access  Public
router.post("/signup", signupController);

export default router;
