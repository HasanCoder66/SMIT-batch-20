import User from "../models/user.js"

const getAllUsers = async (req, res) => {
    
    try {

      const limit = req.query.limit || 10;
      const page = req.query.page - 1
       const sort = req.query.sort || 1 

        const allUsers = await User.find().limit(limit).skip(page * limit).sort(sort)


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


const updateUserController = async (req, res) => {
    
    // throw "id nhi haiii"
    try {
        const {about} = req.body;
     const {id} = req.params;
const user = await User.findById({_id : id})


user.about = about

// save user
await user.save()
console.log("user update hogiya...");


return res.status(200).json({
    status:"true",
    message :"updated user successfully",
    user : user
})

    } catch (error) {
       
       throw error.message
        
    }
}

const deleteUser = async (req, res) => {

     throw "custom generated error"
    const {id} = req.params;

    try {
    const findUser = await User.findByIdAndDelete(id)    

    
return res.status(200).json({
    status:"true",
    message :"user deleted successfully",
})
    } catch (error) {
         res.status(400).json({
            status:"false",
            message:error.message

        })
    }
}

export {getAllUsers, updateUserController, deleteUser}