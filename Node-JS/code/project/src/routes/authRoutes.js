import express from 'express'
import { resendOTP, verifyOTP } from '../controllers/authController.js';


const authRoutes = express.Router();


// auth routes --->

authRoutes.post("/resend-otp", resendOTP)
authRoutes.post("/verify-otp", verifyOTP)

export default authRoutes