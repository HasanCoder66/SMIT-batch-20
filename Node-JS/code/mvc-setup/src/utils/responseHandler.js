const successRes = (statusCode, status, message, res, data=[])=> {
    return res.status(statusCode).json({
        status : status,
        message:message,
        data:data
    })
}


const errRes = (statusCode, status, message, res)=> {
    return res.status(statusCode).json({
        status : status,
        message:message,
    })
}



export {successRes, errRes}