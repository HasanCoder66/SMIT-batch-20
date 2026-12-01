import User from "../models/userModel.js";
import { errRes, successRes } from "../utils/responseHandler.js";
import jwt from 'jsonwebtoken';


const signup = async (req, res) => {
  try {
    const body = req.body;
    console.log("request mai body agaye haii.. -->", body);

    //    await User.create(body);
    if (!body.email || !body.password) {
      errRes(400, false, "all fields are required", res);
    }

    // database mai data add kerna ka 2nd method
    const user = new User(body);
    await user.save();

    successRes(200, true, "user signup successfully", res);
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

    console.log(user.password !== password);
    console.log(user.email !== email);

    if (user.password !== password) {
      return res.status(400).json({
        status: "false",
        message: "invalid credientials",
      });
    }

    if (user.email !== email) {
      return res.status(400).json({
        status: "false",
        message: "invalid credientials",
      });
    }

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
  } catch (error) {}
};

export { signup, login };
