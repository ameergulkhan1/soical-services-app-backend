// utils/comparePassword.js
import bcrypt from "bcryptjs";

export const comparePassword = async (enteredPassword, storedHashedPassword) => {
  try {
    return await bcrypt.compare(enteredPassword, storedHashedPassword);
  } catch (error) {
    console.error("❌ Error comparing passwords:", error);
    throw new Error("Password comparison failed");
  }
};
