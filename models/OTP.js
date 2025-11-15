/**
 * @description OTP (One Time Password) model for email verification and password reset
 */
import mongoose from "mongoose";
const { Schema } = mongoose;

const otpSchema = new Schema({
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  code: {
    type: String,
    required: true,
    minlength: 6,
    maxlength: 6
  },
  type: {
    type: String,
    enum: ['RESET_PASSWORD', 'EMAIL_VERIFICATION'],
    required: true
  },
  expiresAt: {
    type: Date,
    required: true,
    default: () => new Date(Date.now() + 30 * 60 * 1000) // 30 minutes
  },
  used: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes
otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // TTL index
otpSchema.index({ email: 1, type: 1 }); // Compound index for queries

// Methods
otpSchema.methods.isExpired = function() {
  return Date.now() >= this.expiresAt;
};

otpSchema.methods.incrementAttempts = async function() {
  this.attempts += 1;
  if (this.attempts >= 3) {
    throw new Error("Maximum verification attempts exceeded");
  }
  return this.save();
};

otpSchema.methods.markVerified = async function() {
  this.verified = true;
  this.verifiedAt = new Date();
  return this.save();
};

// Statics
otpSchema.statics.deleteAllUserOTPs = async function(email, type) {
  return this.deleteMany({ email, type });
};

const OTP = mongoose.model("OTP", otpSchema);
export default OTP;
