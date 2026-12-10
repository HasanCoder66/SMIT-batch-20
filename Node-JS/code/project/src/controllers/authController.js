import successResponse from "../responseHandler/successResponseHandler.js";
import User from "../models/user.js";
import { v4 as uuidv4 } from "uuid";
import { sendEmailOTP } from "../service/sendEmail.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const login = async (req, res, next) => {
  let token;
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      throw new Error("all fiels are is required");
    }

    let user = await User.findOne({ email: email });

     if(!user){
    throw new Error("user not found")
 }
 
    const isMatchedPassword = await bcrypt.compare(password, user.password);

    console.log("is password true --> ?>",isMatchedPassword)

    if (!isMatchedPassword) {
      throw new Error("invalid credientials");
    }

    if (isMatchedPassword) {
      token = jwt.sign(
        { id: user._id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: 60 * 60 },
      );
    }

    successResponse(
      200,
      true,
      "user login successfully",
      undefined,
      token,
      res,
    );
  } catch (error) {
    next(error.message);
  }
};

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

    if (user.otpExpiry < Date.now()) {
      throw new Error("OTP has Expired!");
    }

    if (user.otp != body.otp) {
      throw new Error("Invalid OTP");
    }

    if (user.otp === body.otp) {
      user.otp = null;
      user.otpExpiry = null;
      user.isEmailVerified = true;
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

const forgotPassword = async (req, res, next) => {
  try {
    const sixthCharacterPass = uuidv4().slice(0, 6);
    const { email } = req.body;

    let user;
    if (email) {
      user = await User.findOne({ email: email });
    }

    if (!email) {
      throw new Error("email is required!");
    }

    const returnSendEmail = await sendEmailOTP(email, sixthCharacterPass);

    user.forgotPassword = sixthCharacterPass;

    await user.save();

    successResponse(
      200,
      true,
      "password sent to email successfully!",
      undefined,
      null,
      res,
    );
  } catch (error) {
    next(error.message);
  }
};

const updatePassword = async (req, res, next) => {
  try {
    const { password, newPassword, confirmPassword, email } = req.body;

    let user;
    if (!password || !newPassword || !confirmPassword || !email) {
      throw new Error("all fields are required");
    }

    if (email) {
      user = await User.findOne({ email: email });
    }

    if (password != user.forgotPassword) {
      throw new Error("incorrect password");
    }

    if (newPassword != confirmPassword) {
      throw new Error("new password or confirm password are not equal");
    } else {
      const hashedPass = await bcrypt.hash(confirmPassword, 12);
      user.password = hashedPass;
      user.forgotPassword = null;
      await user.save();
    }

    return successResponse(
      200,
      true,
      "password updated successfully!",
      undefined,
      null,
      res,
    );
  } catch (error) {
    next(error.message);
  }
};

export { resendOTP, verifyOTP, forgotPassword, updatePassword , login};
