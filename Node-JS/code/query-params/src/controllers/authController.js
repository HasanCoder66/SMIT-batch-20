import User from "../models/user.js";

const signupController = async (req, res) => {
    try {
        
      const user = new User(req.body)
        await user.save()

        return res.status(200).json({
            status:"true",
            message:"user signup successfully!"
        })

    } catch (error) {
        console.log(error.message);
        return res.status(400).json({
            status:"false",
            message: error.message
        })
    }
}


export {signupController}