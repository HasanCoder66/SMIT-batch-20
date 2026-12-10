import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
   
    title:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    description:{
        type:String,
        required:true
    }
    
}, {timestamps:true}
)


const product = mongoose.model("products", productSchema);
export default product