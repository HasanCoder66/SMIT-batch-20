import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
    username:{
        type:String,
        unique :true,
        minLenght:[3,"username must be 3 characters"],
        required:true
    },
    email:{
         type:String,
        unique :true,
        required:true
    },
    password:{
         type:String,
        required:true,
        minLenght:[8, "password at least 8 characters"]
    },
    role:{
        type:String,
        default:"student"
    },
    otp:String,
    otpExpiry:{
        type:Date
    },
    isEmailVerified:{
        type:Boolean,
        default:false
    },
    age:Number,
    forForgotPassword:{
        type:String
    },
    forgotPassword:{
        type:String
    },
    about:String
    
}, {timestamps:true}
)


const user = mongoose.model("users", userSchema);
export default user