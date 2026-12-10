import Product from '../models/product.js'
import successResponse from '../responseHandler/successResponseHandler.js'

const createProduct =async (req, res, next) => {
    try {
      
        const body = req.body;

        if(!body.title || !body.description || !body.price){
            throw new Error("all fields are required!")
        }
        const product = new Product(req.body);

        await product.save()

        return successResponse(200, true, "product added successfully!", null, null, res)
    } catch (error) {
        next(error.message)
    }
}


export {createProduct}