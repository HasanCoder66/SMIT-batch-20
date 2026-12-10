import express from "express";
import {
  resendOTP,
  verifyOTP,
  forgotPassword,
  updatePassword,
  login,
} from "../controllers/authController.js";

const authRoutes = express.Router();

// auth routes --->

authRoutes.post("/resend-otp", resendOTP);
authRoutes.post("/verify-otp", verifyOTP);
authRoutes.post("/forgot-password", forgotPassword);
authRoutes.post("/update-password", updatePassword);
authRoutes.post("/login", login);

export default authRoutes;
