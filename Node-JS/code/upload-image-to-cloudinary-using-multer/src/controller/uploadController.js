import cloudinary from '../config/cloudinary.js'
import Product from '../models/productModel.js'



const singleFileUploadController = async (req, res) => {
    try {
        
        const {title, description} = req.body;
        const file = req.file;

        if(!file){
            return res.status(400).send("jani file do..")
        }

        console.log("file -->",file);
        

         const cloudResponse = await cloudinary.uploader.upload(
                file.path,
                {
                    folder: "users"
                }
            )


            console.log("cloud response -->",cloudResponse)


             const product = await Product.create({
                title,
                description,
                image: cloudResponse.secure_url
            })

         res.status(201).json({
                status: true,
                message: "product created successfully",
            })
    } catch (error) {
         return res.status(400).json({
            status:false,
            message: error.message
        })
    }
}




const multipleFileUploadController = async (req, res) => {
     try {
            
            const {title, description} =req.body;
            const files = req.files
            
            // Check images
         
            if (!files || files.length === 0) {
                return res.status(400).json({
                    status: false,
                    message: "Images are required"
                })
            }

            console.log("files -->" ,files)

            // Upload all images to Cloudinary
            const cloudResponses = await Promise.all(

                
            files.map((file) => {

                   return cloudinary.uploader.upload(
                        file.path,
                        {
                            folder: "users"
                        }
                    )
                   
                })

            )

            console.log("cloud response -->",cloudResponses);
            
            // Extract image URLs
            const imageUrls = cloudResponses.map(
                // (response) => response
                (response) => response.secure_url
            )

            console.log("image urls -->",imageUrls);
            // Create User
            const product = new Product({
                title,
description ,
            
                productImages: imageUrls
            })

           await product.save()
            // Response
            res.status(201).json({
                status: true,
                message: "product created successfully",
                product
            })

        } catch (error) {

            res.status(500).json({
                status: false,
                message: error.message
            })

        }
}



export {singleFileUploadController, multipleFileUploadController}