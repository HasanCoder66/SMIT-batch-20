const errorMiddleware = (err, req, res, next) => {

    console.log("error ---> in middleware",err);

    const statusCode = err.statusCode || 500;
    const message = err || err.message || "bad request"
    return res.status(statusCode).json({
        status:"false",
        message:message
    })
    
}


export {errorMiddleware}