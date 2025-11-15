import express from "express";
import { loginController } from "../../controllers/auth/loginController.js";

const router = express.Router();

// @route   POST /api/auth/login
// @desc    Login existing user
// @access  Public
router.post("/login", loginController);

export default router;
