import express from 'express';
import { getAllUsers, updateUserController , deleteUser} from '../controllers/userController.js';


const userRoute = express.Router()


userRoute.get("/", getAllUsers)
userRoute.put("/:id", updateUserController)
userRoute.delete("/:id", deleteUser)


export default userRoute