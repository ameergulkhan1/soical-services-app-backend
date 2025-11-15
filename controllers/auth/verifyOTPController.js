import OTP from "../../models/OTP.js";
import User from "../../models/User.js";
import { generateToken } from "../../utils/generateToken.js";

export const verifyOTPController = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // 1️⃣ Validate required fields
    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required"
      });
    }

    // 2️⃣ Normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // 3️⃣ Verify OTP (accept both reset and verification types)
    const validOtp = await OTP.findOne({
      email: normalizedEmail,
      code: otp,
      expiresAt: { $gt: new Date() }
    });

    if (!validOtp) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP"
      });
    }

    // If OTP is for password reset, issue a short-lived reset token
    if (validOtp.type === 'RESET_PASSWORD') {
      // mark used
      validOtp.used = true;
      await validOtp.save();

      // generate reset token (short-lived)
      const resetToken = generateToken(
        (await User.findOne({ email: normalizedEmail }))._id,
        { expiresIn: process.env.RESET_TOKEN_EXPIRES_IN || '15m' }
      );

      // cleanup other OTPs for this email/type
      await OTP.deleteMany({ email: normalizedEmail, type: 'RESET_PASSWORD' });

      return res.status(200).json({
        success: true,
        message: 'OTP verified. Use the provided token to reset password.',
        token: resetToken
      });
    }

    // Otherwise treat as email verification
    if (validOtp.type === 'EMAIL_VERIFICATION') {
      await User.findOneAndUpdate({ email: normalizedEmail }, { isVerified: true });
      await OTP.deleteMany({ email: normalizedEmail, type: 'EMAIL_VERIFICATION' });

      return res.status(200).json({
        success: true,
        message: 'Email verified successfully'
      });
    }
  } catch (error) {
    console.error("❌ Verify OTP Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to verify OTP"
    });
  }
};
