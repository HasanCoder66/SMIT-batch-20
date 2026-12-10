import express from 'express'
import { signup, updateUser, deleteUser, getMe } from '../controllers/userController.js';
import { validateUser } from '../middleware/middleware.js';

const userRoutes = express.Router();


// user routes --->

userRoutes.post("/signup", signup)
userRoutes.put("/", validateUser , updateUser)
userRoutes.delete("/", validateUser , deleteUser)
userRoutes.get("/me", validateUser , getMe)


// delete user
// get me
// admin create product 
// deploy backend on vercel


export default userRoutes;