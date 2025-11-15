// routes/index.js
import express from "express";

// Import individual route files
import signupRoutes from "./auth/signupRoutes.js";
import loginRoutes from "./auth/loginRoutes.js";
import forgotPasswordRoutes from "./auth/forgotPasswordRoutes.js";
import verifyOTPRoutes from "./auth/verifyOTPRoutes.js";
import resetPasswordRoutes from "./auth/resetPasswordRoutes.js";
import changePasswordRoutes from "./auth/changePasswordRoutes.js";
import passwordChangedRoutes from "./auth/passwordChangedRoutes.js";

const router = express.Router();

// ✅ Correctly mount auth routes
router.use("/", signupRoutes);         // /api/auth/register
router.use("/", loginRoutes);          // /api/auth/login
router.use("/forgot-password", forgotPasswordRoutes);
router.use("/verify-otp", verifyOTPRoutes);
router.use("/reset-password", resetPasswordRoutes);
router.use("/change-password", changePasswordRoutes);
router.use("/password-changed", passwordChangedRoutes);

export default router;
