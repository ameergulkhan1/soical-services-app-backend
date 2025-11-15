/**
 * @description Generate a JWT token for user authentication
 * @param {string} userId - MongoDB _id of the user
 * @param {Object} options - Optional configuration for token generation
 * @returns {string} JWT token
 */
import jwt from "jsonwebtoken";

export const generateToken = (userId, options = {}) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
      ...options
    }
  );
};
