import express from 'express'
import { signup, updateUser } from '../controllers/userController.js';
import { validateUser } from '../middleware/middleware.js';

const userRoutes = express.Router();


// user routes --->

userRoutes.post("/signup", signup)
userRoutes.put("/", validateUser ,updateUser)

export default userRoutes