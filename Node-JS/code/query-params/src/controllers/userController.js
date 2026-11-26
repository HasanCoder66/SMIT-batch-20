import User from "../models/user.js"

const getAllUsers = async (req, res) => {
    try {

        // {}
const limit = req.query.limit * 1
const page = req.query.limit * 1

const skip = (page - 1) * limit
    
console.log("limit -->",limit);
console.log("page -->",page);
console.log("skip -->",skip);



        const allUsers = await User.find().limit(limit).skip(skip)


         return res.status(200).json({
            status:"true",
            message:"all users retrieved successfully!",
            data:allUsers
        })

    } catch (error) {
         return res.status(400).json({
            status:"false",
            message: error.message
        })
    }
}


export {getAllUsers}