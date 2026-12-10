import successResponse from '../responseHandler/successResponseHandler.js'
import User from '../models/user.js'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4, v7 as uuidv7 } from 'uuid';
import {sendEmailOTP} from '../service/sendEmail.js'
import jwt from 'jsonwebtoken'


const signup = async (req, res, next) => {

    const body = req.body;


    const query = {
     $or : [
        {email:body.email},
        {username:body.username}
     ]
    }

    try {
        
    if(!body.email || !body.password || !body.username ){
        throw new Error("all fileds are required")
    }

    const isExistUser = await User.findOne(query);

    if(isExistUser){
        throw new Error("user already exist please try another email | username")
    }


    const userData = new User(body);

    const otpExpiry = Date.now() + 60000
    const otp = uuidv4().slice(0,4);


  const hashedPass = await bcrypt.hash(body.password, 12);
    userData.password = hashedPass
    userData.otp = otp;
    userData.otpExpiry = otpExpiry

    await userData.save()

   const returnSendOTPHandler = await sendEmailOTP(body.email, otp)

   console.log("returnSendOTPHandler -->", returnSendOTPHandler);
   

        return successResponse(200, true, `user signup successfully and ${returnSendOTPHandler}`, undefined, null, res)
    } catch (error) {
       next(error.message) 
    }
}


// const updateUser = async (req, res, next) => {
//     try {
//         const updateDetails = req.body;
//         const token =req.headers.authorization && req.headers.authorization.split(" ")[1]

//         if(!token){
//             throw new Error("no token provided")
//         }

//         var decodedUser = jwt.verify(token, process.env.JWT_SECRET);

    
//         const updateUser = await User.findByIdAndUpdate(decodedUser.id, updateDetails)


//         successResponse(200, true, "updated user successfully", undefined, null, res)
//     } catch (error) {
//         next(error.message)
//     }
// }
const updateUser = async (req, res, next) => {
    try {
        const updateDetails = req.body;
    
        const updateUser = await User.findByIdAndUpdate(req.user.id, updateDetails)


        successResponse(200, true, "updated user successfully", undefined, null, res)
    } catch (error) {
        next(error.message)
    }
}



const deleteUser = async (req, res, next) => {
    try {
    const currentUser = req.user;

    // console.log(currentUser);
    await User.findByIdAndDelete(currentUser.id)
    

        successResponse(200, true, "deleted user successfully", undefined, null, res)
    } catch (error) {
        next(error.message)
    }
}



const getMe = async (req, res, next) => {
    try {
    const currentUser = req.user;

    // console.log(currentUser);
 const me = await User.findOne({email : currentUser.email})
    

 if(!me){
    throw new Error("user not found")
 }
        successResponse(200, true, "my data retrieve successfully", me, null, res)
    } catch (error) {
        next(error.message)
    }
}

export {signup, updateUser, deleteUser, getMe}