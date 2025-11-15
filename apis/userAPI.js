// apis/userApi.js
import express from "express";
import {
  getUserProfile,
  updateUserProfile,
  deleteUserAccount,
} from "../controllers/user/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get logged-in user's profile
router.get("/profile", authMiddleware, getUserProfile);

// Update user profile
router.put("/profile", authMiddleware, updateUserProfile);

// Delete user account
router.delete("/delete", authMiddleware, deleteUserAccount);

export default router;
