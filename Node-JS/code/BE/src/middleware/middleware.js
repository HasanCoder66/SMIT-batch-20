import jwt from 'jsonwebtoken'
import User from '../models/user.js'


const errorMiddleware = (err, req, res, next) => {

    console.log("error ---> in middleware",err);

    const statusCode = err.statusCode || 500;
    const message = err || err.message || "bad request"
    return res.status(statusCode).json({
        status:"false",
        message:message
    })
    
}


const validateUser = (req, res, next) => {

     try {
        const token =req.headers.authorization && req.headers.authorization.split(" ")[1]

      if(!token){
            throw new Error("no token provided")
        }

          var decodedUser = jwt.verify(token, process.env.JWT_SECRET);

  if(decodedUser){
     req.user = decodedUser 
     next()
  }
     } catch (error) {
        next(error.message)
     }
}


const adminAuthority = async (req, res, next) => {
try {
   const currentUser = req.user
   const userDetails = await User.findOne({email:currentUser.email});



   if(userDetails){

      if(userDetails.role !== "admin"){
         throw new Error("you do not have permissions")
      }else{
         next()
      }
   }


} catch (error) {
   next(error.message)
}
} 


export {errorMiddleware, validateUser, adminAuthority}