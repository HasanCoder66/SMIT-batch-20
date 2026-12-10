import mongoose from "mongoose";

let isConnected = false;

export const connectDB = async () => {

    if (isConnected) {
      console.log("DB already connected");
      return;
    }

    try {
        await mongoose.connect(process.env.MONGO_URI);
        isConnected = true;
        console.log("MONGO DB CONNECTED!");
        
    } catch (error) {
        console.log(error.message);
        
    }
}