import User from "../models/userModel.js";
import { errRes, successRes } from "../utils/responseHandler.js";

const signup = async (req, res) => {

  try {

    const body = req.body;
    console.log("request mai body agaye haii.. -->",body);
    
//    await User.create(body);
    if(!body.email || !body.password){
        errRes(400, false, "all fields are required", res)
    }

    // database mai data add kerna ka 2nd method
    const user = new User(body);
   await user.save()
   

    successRes(200, true, "user signup successfully", res);
    
  } catch (error) {
    errRes(400, false, error.message, res)
  }
};



const login = (req, res) => {};

export { signup, login };
