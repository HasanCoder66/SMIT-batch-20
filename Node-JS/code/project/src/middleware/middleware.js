import jwt from 'jsonwebtoken'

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

export {errorMiddleware, validateUser}