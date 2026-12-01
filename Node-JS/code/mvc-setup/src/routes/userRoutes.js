import express from 'express'
import { getAllUsers , updateUser } from '../controllers/userController.js'



const userRoutes = express.Router()


userRoutes.get("/", getAllUsers) 
userRoutes.put("/", updateUser) 

export default userRoutes