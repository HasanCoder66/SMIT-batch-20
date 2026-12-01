import User from "../models/userModel.js"
import { errRes, successRes } from "../utils/responseHandler.js"
import jwt from 'jsonwebtoken'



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


export const updateUser = async (req, res) => {
    try {
      
        const token = req.headers.authorization && req.headers.authorization.split(" ")[1]
        
        // console.log(token);
        
         if(!token){
            return res.status(400).json({
                status:"false",
                message:"no token provided"
            })
        }
        var decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        console.log(decoded);

        const updateUser = await User.findByIdAndUpdate(decoded.id, req.body)
        // if(!decoded){
        //     return res.status(400).json({
        //         status:"false",
        //         message:"no user found"
        //     })
        // }

        res.status(200).json({
            status:"true",
            message:"user updated successfully!"
        })
        

    } catch (error) {
        res.status(400).json({
            status:"false",
            message:error.message
        })
    }
}

export {getAllUsers}