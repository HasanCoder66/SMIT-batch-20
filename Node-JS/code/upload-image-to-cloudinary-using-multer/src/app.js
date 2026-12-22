import express from "express"
import dotenv from "dotenv"
import uploadRoutes from "./routes/uploadRoute.js"
import connectDB from "./db/connect.js"



dotenv.config()
const app = express()
const PORT = process.env.PORT || 6500
app.use(express.json())


app.use("/api/upload", uploadRoutes)



app.listen(PORT, () => {
    console.log(`Server Running ${PORT}`)
    connectDB()
})