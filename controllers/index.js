// controllers/index.js

// ---------------------------
// Auth Controllers
// ---------------------------
import * as authController from "./auth/authController.js";
import * as otpController from "./auth/otpController.js";
import * as forgotPasswordController from "./auth/forgotPasswordController.js";
import * as resetPasswordController from "./auth/resetPasswordController.js";
import * as changePasswordController from "./auth/changePasswordController.js";
import * as passwordChangedController from "./auth/passwordChangedController.js";

// ---------------------------
// User Controllers
// ---------------------------
import * as userController from "./user/userController.js";

// ---------------------------
// Export all controllers
// ---------------------------
export {
  authController,
  otpController,
  forgotPasswordController,
  resetPasswordController,
  changePasswordController,
  passwordChangedController,
  userController,
};
