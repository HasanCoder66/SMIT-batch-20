import express from 'express'
import { signup } from '../controllers/userController.js';

const userRoutes = express.Router();


// user routes --->

userRoutes.post("/signup", signup)

export default userRoutes