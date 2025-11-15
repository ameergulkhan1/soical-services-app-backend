/**
 * @description Authentication middleware for protecting routes
 */
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import logger from "../utils/logger.js";
import { AppError } from "./errorMiddleware.js";

/**
 * @description Verify JWT token and attach user to request
 */
export const authMiddleware = async (req, res, next) => {
  try {
    // 1️⃣ Check if token exists in headers
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      throw new AppError("No token provided. Please log in.", 401);
    }

    // 2️⃣ Extract and verify token
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3️⃣ Check if user still exists
    const user = await User.findById(decoded.id)
      .select("-password -resetPasswordToken -resetPasswordExpires")
      .lean();

    if (!user) {
      throw new AppError("User no longer exists", 401);
    }

    // 4️⃣ Check if user is verified (optional)
    if (!user.isVerified) {
      throw new AppError("Please verify your email to access this resource", 403);
    }

    // 5️⃣ Grant access
    req.user = user;
    next();
  } catch (error) {
    logger.error("🚫 Auth Failed:", {
      path: req.path,
      error: error.message
    });

    if (error instanceof jwt.JsonWebTokenError) {
      return next(new AppError("Invalid token. Please log in again.", 401));
    }

    if (error instanceof jwt.TokenExpiredError) {
      return next(new AppError("Token expired. Please log in again.", 401));
    }

    next(error);
  }
};

/**
 * @description Check if user has required role
 */
export const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError("Please log in to access this resource", 401));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new AppError("You do not have permission to perform this action", 403)
      );
    }

    next();
  };
};
