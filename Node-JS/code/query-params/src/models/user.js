import mongoose from 'mongoose'


const userSchema = new mongoose.Schema({
    userName : {
        type:String,
        unique: true,
        required: true
        // minLength: [3, "username must above 3 characters"]
    },
    email:{
        type:String,
        unique: true,
        required:true
    },
    password:{
        type:String,
        minLength :  [8, "password must be 8 characters"],
        required:true
    },
    role:{
        type:String,
        required: true,
    },
    age:{
        type:Number,
        required:true,
        min : [18,"age must greater than 18"]
    },
    about:String
})



const userModel = mongoose.model("users", userSchema)
export default userModel;