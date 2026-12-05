import successResponse from '../responseHandler/successResponseHandler.js'
import User from '../models/user.js'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4, v7 as uuidv7 } from 'uuid';
import {sendEmailOTP} from '../service/sendEmail.js'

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


export {signup}