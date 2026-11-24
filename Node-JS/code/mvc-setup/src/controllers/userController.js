import User from "../models/userModel.js"
import { errRes, successRes } from "../utils/responseHandler.js"

const getAllUsers = async (req, res) =>{
    try {
       const allUsers = await User.find();

       if(allUsers){
        successRes(200, true, "fetched all users", res, allUsers)
       }
    } catch (error) {
        errRes(400, false, error.message, res)
    }
}


export {getAllUsers}