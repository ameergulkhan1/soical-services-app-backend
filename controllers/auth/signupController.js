import jwt from "jsonwebtoken";
import User from "../../models/User.js";

export const signupController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1️⃣ Validate required fields
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Name, email, and password are required" });
    }

    // 2️⃣ Normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // 3️⃣ Check if user already exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res
        .status(409)
        .json({ success: false, message: "Email already registered" });
    }

    // 4️⃣ Create user (password gets hashed automatically via pre-save)
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
    });

    // 5️⃣ Generate JWT token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );

    // 6️⃣ Return success
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    // Duplicate key (email already exists)
    if (error.code === 11000 && error.keyValue?.email) {
      return res
        .status(409)
        .json({ success: false, message: "Email already registered" });
    }

    // Validation error
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res
        .status(400)
        .json({ success: false, message: messages.join(". ") });
    }

    console.error("❌ Signup Error:", error);

    // Safe error message
    return res.status(500).json({
      success: false,
      message:
        process.env.NODE_ENV === "development"
          ? error.message
          : "Something went wrong. Please try again later.",
    });
  }
};
