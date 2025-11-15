import User from "../../models/User.js";
import { generateOTP } from "../../utils/otpGenerator.js";
import OTP from "../../models/OTP.js";
import { sendEmail } from "../../config/email.js";

export const forgotPassword = async (req, res) => {
  let savedOTP = null;

  try {
    const { email } = req.body;
    
    // Check if email exists
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required"
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Verify user exists
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No account found with this email"
      });
    }

    // Generate OTP
    const code = generateOTP();

    try {
      // Delete any existing OTPs
      await OTP.deleteMany({ 
        email: normalizedEmail,
        type: 'RESET_PASSWORD'
      });

      // Create new OTP
      savedOTP = await OTP.create({
        email: normalizedEmail,
        code,
        type: 'RESET_PASSWORD'
      });

      // Send email
      const sendResult = await sendEmail({
        to: normalizedEmail,
        subject: "Password Reset Code",
        text: `Your password reset code is: ${code}. This code will expire in 30 minutes.`
      });

      // Return preview URL in development for easier testing
      if (process.env.NODE_ENV === 'development' && sendResult && sendResult.previewUrl) {
        return res.json({
          success: true,
          message: "Reset code sent successfully",
          previewUrl: sendResult.previewUrl
        });
      }

      return res.json({ 
        success: true,
        message: "Reset code sent successfully"
      });

    } catch (error) {
      // Clean up OTP if email fails
      if (savedOTP) {
        await OTP.findByIdAndDelete(savedOTP._id);
      }

      // Check for specific error types
      if (error.message.includes('SMTP credentials')) {
        console.error("Email Configuration Error:", error);
        return res.status(500).json({
          success: false,
          message: "Unable to send reset code. Please contact support."
        });
      }

      throw error; // Re-throw for general error handling
    }

  } catch (error) {
    console.error("❌ Forgot Password Error:", error);
    
    return res.status(500).json({
      success: false,
      message: "Failed to process password reset request"
    });
  }
};
