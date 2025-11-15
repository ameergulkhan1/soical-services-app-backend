/**
 * @description Input validation middleware
 */
import { validateEmail as validateEmailUtil } from "../utils/validateEmail.js";
import { AppError } from "./errorMiddleware.js";

/**
 * @description Validate email input
 */
export const validateEmail = (req, res, next) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      throw new AppError("Email is required", 400);
    }

    const { isValid, normalized } = validateEmailUtil(email);
    if (!isValid) {
      throw new AppError("Invalid email format", 400);
    }

    // Attach normalized email to request
    req.body.email = normalized;
    next();
  } catch (error) {
    next(error);
  }
};

/**
 * @description Validate password change input
 */
export const validatePasswordChange = (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      throw new AppError("Current password and new password are required", 400);
    }

    if (currentPassword === newPassword) {
      throw new AppError("New password must be different from current password", 400);
    }

    validatePassword(newPassword);
    next();
  } catch (error) {
    next(error);
  }
};

/**
 * @description Validate password reset input
 */
export const validatePasswordReset = (req, res, next) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      throw new AppError("Email, OTP, and new password are required", 400);
    }

    const { isValid, normalized } = validateEmailUtil(email);
    if (!isValid) {
      throw new AppError("Invalid email format", 400);
    }

    validatePassword(newPassword);
    validateOTP(otp);

    // Attach normalized email
    req.body.email = normalized;
    next();
  } catch (error) {
    next(error);
  }
};

/**
 * @description Validate OTP verification input
 */
export const validateOTPVerification = (req, res, next) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      throw new AppError("Email and OTP are required", 400);
    }

    const { isValid, normalized } = validateEmailUtil(email);
    if (!isValid) {
      throw new AppError("Invalid email format", 400);
    }

    validateOTP(otp);

    // Attach normalized email
    req.body.email = normalized;
    next();
  } catch (error) {
    next(error);
  }
};

// Helper Functions

/**
 * @description Validate password strength
 */
const validatePassword = (password) => {
  if (typeof password !== "string" || password.length < 8) {
    throw new AppError("Password must be at least 8 characters long", 400);
  }

  if (!/(?=.*[a-z])/.test(password)) {
    throw new AppError("Password must contain at least one lowercase letter", 400);
  }

  if (!/(?=.*[A-Z])/.test(password)) {
    throw new AppError("Password must contain at least one uppercase letter", 400);
  }

  if (!/(?=.*\d)/.test(password)) {
    throw new AppError("Password must contain at least one number", 400);
  }

  if (!/(?=.*[\W_])/.test(password)) {
    throw new AppError("Password must contain at least one special character", 400);
  }
};

/**
 * @description Validate OTP format
 */
const validateOTP = (otp) => {
  if (!/^\d{6}$/.test(otp)) {
    throw new AppError("OTP must be a 6-digit number", 400);
  }
};

/**
 * @description Validate new password provided during reset (token-based)
 */
export const validateNewPassword = (req, res, next) => {
  try {
    const { password } = req.body;
    if (!password) {
      throw new AppError("New password is required", 400);
    }
    validatePassword(password);
    next();
  } catch (error) {
    next(error);
  }
};