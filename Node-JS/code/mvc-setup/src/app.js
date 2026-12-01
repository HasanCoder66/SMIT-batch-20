import express from 'express'
import dotenv from 'dotenv'
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import connectDB from './db/db.js';

const app = express()
const PORT = process.env.PORT || 5500;
dotenv.config()

app.use(express.json());
// app.use((req, res, next) => {
//     console.log("mera middleware chl raha haii..");
//     next()
// })

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status : "true",
        message : "health is good"
    })
})


// authentication
app.use("/api/auth", authRoutes)
// courses

// users
app.use("/api/users", userRoutes)


app.listen(PORT , () => {
    console.log(`Server is listening on port ${PORT}`);
    connectDB()
})