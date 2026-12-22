import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    title: String,
    description: String,
    price: String,
    image:{
        type:String
    },
    productImages:[
        {type:String}
    ]
})

const Product = mongoose.model("product", productSchema)
export default Product