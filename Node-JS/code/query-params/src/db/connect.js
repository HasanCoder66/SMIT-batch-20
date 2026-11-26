import mongoose from 'mongoose'

const connectDb =async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("databse is connected");
        
    } catch (error) {
        console.log(error.message);
        
    }
} 

export default connectDb