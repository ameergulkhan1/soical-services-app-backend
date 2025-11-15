import jwt from "jsonwebtoken";
import User from "../../models/User.js";

/**
 * Reset password using a short-lived token issued after OTP verification.
 * Token can be provided as a URL param (/reset-password/:token) or in the
 * Authorization header as Bearer <token>.
 */
export const resetPasswordController = async (req, res) => {
  try {
    const token = req.params.token || (req.headers.authorization && req.headers.authorization.split(" ")[1]);
    const { password: newPassword } = req.body;

    if (!token) {
      return res.status(401).json({ success: false, message: "Reset token is required" });
    }

    if (!newPassword) {
      return res.status(400).json({ success: false, message: "New password is required" });
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ success: false, message: "Invalid or expired reset token" });
    }

    // Find user and update password
    const user = await User.findById(decoded.id).select("+password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    user.password = newPassword;
    await user.save();

    return res.status(200).json({ success: true, message: "Password updated successfully" });
  } catch (error) {
    console.error("❌ Reset Password Error:", error);
    return res.status(500).json({ success: false, message: "Failed to reset password" });
  }
};
