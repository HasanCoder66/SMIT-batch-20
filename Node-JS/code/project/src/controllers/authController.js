import successResponse from "../responseHandler/successResponseHandler.js";
import User from "../models/user.js";
import { v4 as uuidv4 } from "uuid";
import { sendEmailOTP } from "../service/sendEmail.js";

const resendOTP = async (req, res, next) => {
  try {
    const body = req.body;

    if (!body.email) {
      throw new Error("Email is required");
    }

    const user = await User.findOne({ email: body.email });

    if (!user) {
      throw new Error("user not found");
    }

    user.otp = null;
    user.otpExpiry = null;

    const otpExpiry = Date.now() + 60000;
    const otp = uuidv4().slice(0, 4);

    user.otp = otp;
    user.otpExpiry = otpExpiry;

    const returnSendOTPHandler = await sendEmailOTP(body.email, otp);
    await user.save();

    return successResponse(
      200,
      true,
      `${returnSendOTPHandler}`,
      undefined,
      null,
      res,
    );
  } catch (error) {
    next(error.message);
  }
};



const verifyOTP = async (req, res, next) => {
  try {
    const body = req.body;

    if (!body.otp || !body.email) {
      throw new Error("OTP and Email are required");
    }

    const user = await User.findOne({ email: body.email });

    if (!user) {
      throw new Error("user not found");
    }

    
    if(user.otpExpiry < Date.now()){
        throw new Error("OTP has Expired!")
    }

    if(user.otp != body.otp){
        throw new Error("Invalid OTP")
    }

    if(user.otp === body.otp){
    user.otp = null;
    user.otpExpiry = null;
    user.isEmailVerified  = true;
    }


      await user.save();

  

    return successResponse(
      200,
      true,
      `Email Verified Successfully!`,
      undefined,
      null,
      res,
    );
  } catch (error) {
    next(error.message);
  }
};



export { resendOTP, verifyOTP };
