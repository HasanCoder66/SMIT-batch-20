import express from 'express';
import { signupController } from '../controllers/authController.js';


const authRoute = express.Router()


authRoute.post("/signup", signupController)


export default authRoute