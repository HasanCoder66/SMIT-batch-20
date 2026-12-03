import User from "../models/userModel.js";
import { errRes, successRes } from "../utils/responseHandler.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs'
import {sendEmailOTP} from '../service/email.js'
import { v4 as uuidv4 } from 'uuid';


const signup = async (req, res) => {
  try {
    const body = req.body;
    console.log("request mai body agaye haii.. -->", body);

    //    await User.create(body);
    if (!body.email || !body.password) {
      errRes(400, false, "all fields are required", res);
    }

    bcrypt.genSalt(12, (err, salt) => {
  bcrypt.hash(body.password, salt, async function (err, hash) {
    // Store hash in your password DB

  const user = new User(body);
  user.password = hash
  await user.save();

  const otp = uuidv4().slice(0,6)


  sendEmailOTP(req.body.email, otp)



    successRes(200, true, "user signup successfully", res);
  });
});


    // database mai data add kerna ka 2nd method
  
  } catch (error) {
    errRes(400, false, error.message, res);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: "false",
        message: "all fields are required",
      });
    }

    const user = await User.findOne({ email: email });

    if (!user) {
      return res.status(404).json({
        status: "false",
        message: "user not found",
      });
    }

   bcrypt.compare(password, user.password, (err, result) => {
  // res === true
  if(result){
    console.log("on seen haii..");
    
    const token = jwt.sign(
      {
       id: user._id,
       email : user.email
      },
     process.env.JWT_SECRET_KEY,
      { expiresIn: 60 * 60 }
    );

    res.status(200).json({
      status: "true",
      message: "user logged in successfully",
      token : token
    });
  }else{
  return res.status(400).json({
      status:"false",
      message:"invalid credientials"
    })
  }
});

    // if (user.password !== password) {
    //   return res.status(400).json({
    //     status: "false",
    //     message: "invalid credientials",
    //   });
    // }

    // if (user.email !== email) {
    //   return res.status(400).json({
    //     status: "false",
    //     message: "invalid credientials",
    //   });
    // }

    

   
  } catch (error) {}
};

export { signup, login };
