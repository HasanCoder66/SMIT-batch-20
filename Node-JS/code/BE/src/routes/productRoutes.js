import express from 'express'
import { adminAuthority, validateUser } from '../middleware/middleware.js';
import { createProduct } from '../controllers/productController.js';

const productRoutes = express.Router();


// user routes --->

productRoutes.post("/", validateUser, adminAuthority, createProduct)



// delete user
// get me
// admin create product 
// deploy backend on vercel


export default productRoutes;