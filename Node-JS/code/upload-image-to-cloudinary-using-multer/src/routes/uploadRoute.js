import express from 'express'
import { multipleFileUploadController, singleFileUploadController } from '../controller/uploadController.js'
import { upload } from '../multer/upload.js'


const uploadRoutes = express.Router()


uploadRoutes.post("/single", upload.single("productImage"), singleFileUploadController)

uploadRoutes.post("/multiple", upload.array("images", 4), multipleFileUploadController)


export default uploadRoutes